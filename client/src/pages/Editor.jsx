import React, { useState } from 'react';
import API from '../utils/api';
import { useNavigate } from 'react-router-dom';

export default function Editor(){
  const [text, setText] = useState('');
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/clips', { content: text });
      setCode(res.data.code);
      setMsg(`Saved. Expires at: ${new Date(res.data.expiresAt).toLocaleTimeString()}`);
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Error saving');
    }
  };

  const logout = () => { localStorage.removeItem('token'); nav('/login'); };

  return (
    <div style={{padding:20}}>
      <h2>Editor</h2>
      <button onClick={()=>nav('/retrieve')}>Go to retrieve</button>
      <button onClick={logout} style={{marginLeft:10}}>Logout</button>
      <form onSubmit={submit} style={{marginTop:20}}>
        <textarea value={text} onChange={e=>setText(e.target.value)} rows={10} cols={60} placeholder="Paste text here" />
        <div><button>Save & Generate Code</button></div>
      </form>
      {code && <div style={{marginTop:10}}>Code: <b>{code}</b> — open /retrieve/{code}</div>}
      <div>{msg}</div>
    </div>
  );
}
