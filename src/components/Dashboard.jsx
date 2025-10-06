export default function Dashboard() {
  return (
    <div style={{ marginLeft: '270px', padding: '2rem', color: 'white' }}>
      <h1>Selamat datang di Dashboard</h1>
      <p>Saldo: <strong>0.000 BEER</strong></p>
      <div style={{
        marginTop: '2rem',
        background: '#202020',
        padding: '1rem',
        borderRadius: '10px'
      }}>
        <h3>Aktivitas Mining</h3>
        <p>Mulai mining untuk mendapatkan reward harian.</p>
        <button style={{
          background: '#0f0',
          color: '#000',
          border: 'none',
          borderRadius: '5px',
          padding: '0.5rem 1rem',
          fontWeight: 'bold'
        }}>Mulai Mining</button>
      </div>
    </div>
  );
}
