import CalendarView from '@/components/CalendarView';

export default function Home() {
  return (
    <main className="container" style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Background Decorative Elements */}
      <div style={{ 
        position: 'fixed', top: '10%', right: '10%', width: '300px', height: '300px', 
        background: 'rgba(99, 102, 241, 0.15)', borderRadius: '50%', filter: 'blur(80px)', zIndex: -1 
      }} />
      <div style={{ 
        position: 'fixed', bottom: '10%', left: '10%', width: '400px', height: '400px', 
        background: 'rgba(168, 85, 247, 0.15)', borderRadius: '50%', filter: 'blur(100px)', zIndex: -1 
      }} />

      <CalendarView />
      
      <footer style={{ marginTop: '5rem', textAlign: 'center', paddingBottom: '2rem' }}>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem' }}>
          &copy; 2026 Smart Planner. Powered by Supabase & Antigravity.
        </p>
      </footer>
    </main>
  );
}
