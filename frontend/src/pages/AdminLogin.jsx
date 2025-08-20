import { useState } from 'react';
import { api } from '../api';
import { useAdminAuth } from '../context/auth';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin(){
  const [username, setU] = useState('admin');
  const [password, setP] = useState('admin123');
  const [err, setErr] = useState('');
  const { login } = useAdminAuth();
  const nav = useNavigate();

  const onSubmit = async (e)=>{
    e.preventDefault();
    setErr('');
    try{
      const data = await api('/api/admin/auth/login', { method:'POST', body:{ username, password }, auth:'admin' });
      login(data);
      nav('/admin');
    }catch(e){ setErr(e.message); }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-4">
        <div className="card">
          <div className="card-body">
            <h4>Admin Login</h4>
            <form onSubmit={onSubmit} className="d-grid gap-2 mt-3">
              <input className="form-control" placeholder="Username" value={username} onChange={e=>setU(e.target.value)} />
              <input className="form-control" placeholder="Password" type="password" value={password} onChange={e=>setP(e.target.value)} />
              <button className="btn btn-primary">Login</button>
              {err && <div className="alert alert-danger">{err}</div>}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
