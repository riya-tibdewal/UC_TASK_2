import React, { useState } from 'react';
import API from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/auth/register', { email, password, username });
      setMsg('Registered! Redirecting to login...');
      setTimeout(() => nav('/login'), 800);
    } catch (err) {
      setMsg( 'Error');
    }
  };

  return (
    <div style={{padding:20}}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <div><input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input placeholder="Username (optional)" value={username} onChange={e=>setUsername(e.target.value)} /></div>
        <div><input placeholder="Password" value={password} type="password" onChange={e=>setPassword(e.target.value)} /></div>
        <button>Register</button>
      </form>
      <div>{msg}</div>
    </div>
  );
}
