import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert('Registrasi berhasil! Silakan login.');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '5rem', color: 'white' }}>
      <h2>Register Akun Baru</h2>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br /><br />
      <input placeholder="Password" type="password" onChange={e => setPassword(e.target.value)} /><br /><br />
      <button onClick={handleRegister}>Daftar</button>
    </div>
  );
}
