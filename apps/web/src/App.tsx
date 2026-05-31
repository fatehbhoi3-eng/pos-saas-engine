import React, { useState } from 'react';
import { trpc } from './trpc';
import { QrCode, Pizza, CheckCircle, RadioTower, ChefHat, Clock } from 'lucide-react';

// ==========================================
// SCREEN 1: THE POS TERMINAL (Your 9:16 UI)
// ==========================================
function PosTerminal() {
  const pingQuery = trpc.ping.useQuery();
  const createOrderMutation = trpc.createOrder.useMutation({
    onSuccess: () => {
      setStep(3); 
      setTimeout(() => setStep(0), 4500); 
    }
  });
  
  const [step, setStep] = useState(0);

  const triggerTutorialSequence = () => {
    if (step !== 0) return;
    setStep(1); 
    setTimeout(() => {
      setStep(2); 
      createOrderMutation.mutate({ tableNumber: 4, item: 'Large Margherita Pizza' });
    }, 2000); 
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#000000', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ width: '360px', height: '640px', backgroundColor: '#09090b', borderRadius: '40px', border: '10px solid #27272a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ padding: '2rem 1.5rem', borderBottom: '1px solid #27272a', backgroundColor: '#18181b' }}>
          <h1 style={{ margin: 0, color: '#ffffff', fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <RadioTower size={20} color="#4ade80" /> Master Terminal
          </h1>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.875rem', color: pingQuery.isSuccess ? '#4ade80' : '#71717a' }}>
            {pingQuery.isSuccess ? pingQuery.data.message : 'Connecting...'}
          </p>
        </div>

        <div style={{ height: '70%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '2rem', textAlign: 'center' }}>
          
          <div style={{ opacity: step === 0 ? 1 : 0, transform: `scale(${step === 0 ? 1 : 0.95})`, transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)', position: 'absolute' }}>
            <QrCode size={80} color="#71717a" style={{ margin: '0 auto', opacity: 0.5 }} />
            <h2 style={{ color: '#e4e4e7', marginTop: '1.5rem' }}>Awaiting Scan</h2>
          </div>

          <div style={{ opacity: step === 1 ? 1 : 0, transform: `translateY(${step === 1 ? '0px' : '20px'})`, transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)', position: 'absolute' }}>
            <QrCode size={80} color="#38bdf8" style={{ margin: '0 auto', filter: 'drop-shadow(0 0 15px rgba(56, 189, 248, 0.5))' }} />
            <h2 style={{ color: '#38bdf8', marginTop: '1.5rem' }}>QR Scanned</h2>
          </div>

          <div style={{ opacity: step === 2 ? 1 : 0, transform: `scale(${step === 2 ? 1 : 1.05})`, transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)', position: 'absolute' }}>
            <Pizza size={80} color="#fbbf24" style={{ margin: '0 auto', filter: 'drop-shadow(0 0 15px rgba(251, 191, 36, 0.3))' }} />
            <h2 style={{ color: '#fbbf24', marginTop: '1.5rem' }}>Order Placed!</h2>
          </div>

          <div style={{ opacity: step === 3 ? 1 : 0, transform: `translateY(${step === 3 ? '0px' : '-20px'})`, transition: 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)', position: 'absolute' }}>
            <CheckCircle size={80} color="#4ade80" style={{ margin: '0 auto', filter: 'drop-shadow(0 0 15px rgba(74, 222, 128, 0.5))' }} />
            <h2 style={{ color: '#4ade80', marginTop: '1.5rem' }}>Order Dispatched</h2>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: '2rem', left: '0', right: '0', display: 'flex', justifyContent: 'center' }}>
          <button onClick={triggerTutorialSequence} disabled={step !== 0 || !pingQuery.isSuccess} style={{ backgroundColor: step === 0 && pingQuery.isSuccess ? '#ffffff' : '#27272a', color: step === 0 && pingQuery.isSuccess ? '#000000' : '#71717a', border: 'none', padding: '1rem 2rem', borderRadius: '99px', fontSize: '1rem', fontWeight: 'bold', cursor: step === 0 && pingQuery.isSuccess ? 'pointer' : 'not-allowed', transition: 'background-color 0.3s ease' }}>
            Simulate Table Scan
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SCREEN 2: THE KITCHEN DISPLAY (Real-time)
// ==========================================
function KitchenDisplay() {
  const { data: orders, isLoading } = trpc.getOrders.useQuery(undefined, { refetchInterval: 1000 });
  
  // NEW: Hook up the complete order mutation
  const completeOrderMutation = trpc.completeOrder.useMutation();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#09090b', color: '#ffffff', fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid #27272a', paddingBottom: '1rem', marginBottom: '2rem' }}>
        <ChefHat size={32} color="#fbbf24" />
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Kitchen Engine</h1>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4ade80' }}>
          <div style={{ width: '10px', height: '10px', backgroundColor: '#4ade80', borderRadius: '50%', boxShadow: '0 0 10px #4ade80' }}></div>
          Live Sync Active
        </div>
      </header>

      {isLoading ? (
        <p style={{ color: '#71717a' }}>Loading kitchen queue...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {orders?.length === 0 ? (
            <p style={{ color: '#71717a', fontSize: '1.2rem' }}>No active orders. Kitchen is clear!</p>
          ) : (
            orders?.map((order) => (
              <div key={order.id} style={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '16px', padding: '1.5rem', borderLeft: '4px solid #fbbf24', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#ffffff' }}>Table {order.tableNumber}</h2>
                  <span style={{ backgroundColor: '#3f3f46', padding: '0.25rem 0.75rem', borderRadius: '99px', fontSize: '0.875rem' }}>New</span>
                </div>
                <p style={{ fontSize: '1.2rem', color: '#e4e4e7', margin: '0 0 1.5rem 0', fontWeight: 'bold' }}>1x {order.item}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#71717a', fontSize: '0.875rem' }}>
                    <Clock size={16} /> 
                    {new Date(order.timestamp).toLocaleTimeString()}
                  </div>
                  
                  {/* NEW: The Kitchen Action Button */}
                  <button 
                    onClick={() => completeOrderMutation.mutate({ id: order.id })}
                    style={{ backgroundColor: '#4ade80', color: '#000000', border: 'none', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: 'opacity 0.2s' }}
                  >
                    Complete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// ==========================================
// THE ROUTER (Decides which screen to show)
// ==========================================
export default function App() {
  const path = window.location.pathname;
  
  if (path === '/kitchen') {
    return <KitchenDisplay />;
  }
  
  return <PosTerminal />;
}