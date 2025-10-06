export default function Sidebar() {
  return (
    <aside style={{
      width: '250px',
      background: '#181818',
      color: '#ccc',
      height: '100vh',
      padding: '1rem',
      borderRight: '1px solid #333',
      position: 'fixed',
      top: 0,
      left: 0
    }}>
      <h3>Dashboard</h3>
      <ul style={{ listStyle: 'none', marginTop: '2rem', padding: 0 }}>
        <li>Mining</li>
        <li>Transactions</li>
        <li>Profile</li>
      </ul>
    </aside>
  );
}
