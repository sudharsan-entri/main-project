import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useCustomerAuth } from '../context/auth';

export default function Navbar(){
  const { user, logout } = useCustomerAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const onLogout = ()=>{ logout(); nav('/login'); }
  return (
    <nav className="navbar navbar-expand-lg navbar-dark border-bottom" style={{borderColor:'#243049'}}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">🎬 TMS</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><NavLink className="nav-link" to="/">Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/shows">Shows</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/admin">Admin</NavLink></li>
          </ul>
          <form className="d-flex me-2" onSubmit={(e)=>{e.preventDefault(); const q=e.target.q.value; nav('/?q='+encodeURIComponent(q));}}>
            <input className="form-control me-2" name="q" type="search" placeholder="Search movies..." defaultValue={new URLSearchParams(loc.search).get('q')||''} />
            <button className="btn btn-outline-light" type="submit">Search</button>
          </form>
          {user ? (
            <div className="d-flex align-items-center gap-2">
              <span className="small text-secondary">Hi, <b>{user.name||'Guest'}</b></span>
              <button className="btn btn-sm btn-outline-light" onClick={onLogout}>Logout</button>
            </div>
          ) : (
            <Link className="btn btn-primary" to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
