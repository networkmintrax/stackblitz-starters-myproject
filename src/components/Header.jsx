export default function Header() {
  return (
    <header style={{
      padding: '1rem 2rem',
      background: '#101010',
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderBottom: '1px solid #333'
    }}>
      <h2>Mintrax Clone</h2>
      <button style={{
        background: '#0f0',
        border: 'none',
        color: '#000',
        padding: '0.5rem 1rem',
        borderRadius: '5px',
        fontWeight: 'bold'
      }}>Logout</button>
    </header>
  );
}
