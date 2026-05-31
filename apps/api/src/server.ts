import * as trpcExpress from '@trpc/server/adapters/express';
import { appRouter } from './router.js';
import { createContext } from './context.js';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = process.env.PORT || 4000;

// 1. HTTP Security Headers (Mitigates XSS, Clickjacking, MIME sniffing)
app.use(helmet());

// 2. Strict CORS Configuration (Only allow trusted terminal origins)
const allowedOrigins = ['http://localhost:3000'];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Blocked by CORS policy - Unauthorized Terminal Request'));
    }
  },
  methods: ['GET', 'POST', 'PATCH'],
  credentials: true,
}));

app.use(express.json({ limit: '10mb' })); // Limit payload sizes to prevent DDoS

// 3. Global DDoS & Brute Force Protection
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: { error: 'Too many requests, please try again later.' }
});
app.use('/api/', globalLimiter);

// 4. Custom Multi-Tenant Context Middleware
interface AuthenticatedRequest extends Request {
  tenantId?: string;
  terminalId?: string;
}

const enforceTenantIsolation = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const tenantId = req.headers['x-tenant-id'] as string;
  const apiKey = req.headers['x-terminal-key'] as string;

  if (!tenantId || !apiKey) {
    return res.status(401).json({ error: 'Missing security context credentials.' });
  }

  // TODO: Validate API key against tenant database cache mapping
  req.tenantId = tenantId;
  next();
};

// 5. Secure Sync Route Target
app.post('/api/v1/sync', enforceTenantIsolation, async (req: AuthenticatedRequest, res: Response) => {
  const { changes, lastPulledAt } = req.body;
  
  // TODO: Handshake data changes to processing engine/CRDT pipeline
  // Always scope actions to req.tenantId to prevent Cross-Tenant Data Bleeding
  
  res.status(200).json({
    status: 'success',
    clientTenant: req.tenantId,
    serverTimestamp: Date.now()
  });
});
// tRPC Router Pipeline
app.use(
  '/trpc',
  trpcExpress.createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);
// 6. Centralized Error Boundary (Prevents Stack Trace Leakage)
app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
  console.error('[Security Alert] Internal Error:', err);
  res.status(500).json({ error: 'An unexpected system error occurred.' });
});

app.listen(PORT, () => {
  console.log(`🔒 Secure Multi-Tenant POS Gateway running on port ${PORT}`);
});

export default app;
