import React, { useState, useEffect } from 'react';
import API from '../utils/api';
import { useParams, useNavigate } from 'react-router-dom';

export default function Retrieve(){
  const { code: paramCode } = useParams();
  const [code, setCode] = useState(paramCode || '');
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState('');
  const nav = useNavigate();

  useEffect(()=>{ if (paramCode) fetchCode(paramCode); }, [paramCode]);

  const fetchCode = async (c) => {
    setMsg(''); setContent('');
    try {
      const res = await API.get(`/clips/${c}`);
      setContent(res.data.content);
    } catch (err) {
      setMsg(err?.response?.data?.message || 'Not found/expired');
    }
  };

  return (
    <div style={{padding:20}}>
      <h2>Retrieve Text</h2>
      <form onSubmit={(e)=>{ e.preventDefault(); fetchCode(code); }}>
      <input value={code} onChange={e=>setCode(e.target.value)} placeholder="Enter code" />
      <button>Get</button>
      </form>
      {msg && <div style={{marginTop:10}}>{msg}</div>}
      {content && <pre style={{marginTop:10, whiteSpace:'pre-wrap', background:'#f7f7f7', padding:10}}>{content}</pre>}
      <div style={{marginTop:10}}>
        <button onClick={()=>nav('/editor')}>Back to editor</button>
      </div>
    </div>
  );
}
