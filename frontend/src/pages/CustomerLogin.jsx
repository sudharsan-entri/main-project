import { useState } from 'react';
import { api } from '../api';
import { useCustomerAuth } from '../context/auth';
import { useNavigate } from 'react-router-dom';

export default function CustomerLogin(){
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const { login } = useCustomerAuth();
  const nav = useNavigate();

  const sendOtp = async (e)=>{
    e.preventDefault();
    setErr(''); setMsg('');
    try{
      await api('/api/customer/otp/request', { method:'POST', body:{ mobile } });
      setMsg('OTP sent. (For dev/testing, check backend logs or use 000000.)');
      setStep(2);
    }catch(e){ setErr(e.message); }
  };
  const verifyOtp = async (e)=>{
    e.preventDefault();
    setErr('');
    try{
      const res = await api('/api/customer/otp/verify', { method:'POST', body:{ mobile, code, name, email } });
      login(res);
      nav('/');
    }catch(e){ setErr(e.message); }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6">
        <div className="card">
          <div className="card-body">
            <h4 className="card-title mb-3">Login with Mobile</h4>
            {step===1 && (
              <form onSubmit={sendOtp} className="d-grid gap-2">
                <input className="form-control" placeholder="Mobile number" value={mobile} onChange={e=>setMobile(e.target.value)} required />
                <button className="btn btn-primary">Send OTP</button>
              </form>
            )}
            {step===2 && (
              <form onSubmit={verifyOtp} className="d-grid gap-2">
                <div className="row g-2">
                  <div className="col-md-6"><input className="form-control" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} /></div>
                  <div className="col-md-6"><input className="form-control" placeholder="Email (to receive ticket)" type="email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
                </div>
                <input className="form-control" placeholder="Enter OTP" value={code} onChange={e=>setCode(e.target.value)} required />
                <button className="btn btn-primary">Verify & Continue</button>
              </form>
            )}
            {msg && <div className="alert alert-success mt-3">{msg}</div>}
            {err && <div className="alert alert-danger mt-3">{err}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
