import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAdminAuth } from '../context/auth';

function Crud({ title, cols, data, onSave, onDelete }){
  const [draft, setDraft] = useState({});
  const modalId = `editModal-${title.replace(/\s+/g, '')}`;

  return (
    <div className="card mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="mb-0">{title}</h5>
          <button className="btn btn-sm btn-primary" onClick={()=>setDraft({})} data-bs-toggle="modal" data-bs-target={`#${modalId}`}>Add</button>
        </div>
        <div className="table-responsive mt-3">
          <table className="table table-sm table-dark align-middle">
            <thead><tr>{cols.map(c=> <th key={c.key}>{c.label}</th>)}<th></th></tr></thead>
            <tbody>
              {data.map(row=>(
                <tr key={row._id}>
                  {cols.map(c=> <td key={c.key}>{c.render? c.render(row[c.key], row) : (Array.isArray(row[c.key])? row[c.key].join(', '): String(row[c.key]||''))}</td>)}
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-light me-2" data-bs-toggle="modal" data-bs-target={`#${modalId}`} onClick={()=>setDraft(row)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={()=>onDelete(row._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="modal fade" id={modalId} tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">{draft?._id? 'Edit' : 'Add'}</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                {cols.map(c=> (
                  <div className="mb-2" key={c.key}>
                    <label className="form-label">{c.label}</label>
                    {c.type==='select' ? (
                      <select className="form-select" value={draft[c.key] || ''} onChange={e=>setDraft(d=>({...d, [c.key]: e.target.value}))}>
                        <option value="">--</option>
                        {c.options?.map(o=> <option key={o.value} value={o.value}>{o.label}</option>)}
                      </select>
                    ) : (
                      // <input className="form-control" value={Array.isArray(draft[c.key])?draft[c.key].join(', '):(draft[c.key] || '')} onChange={e=>setDraft(d=>({...d, [c.key]: c.array? e.target.value.split(',').map(s=>s.trim()).filter(Boolean): e.target.value}))} placeholder={c.placeholder||''} />
                      <input className="form-control" value={draft[c.key] || ''} onChange={e=>setDraft(d=>({...d, [c.key]: e.target.value}))} placeholder={c.placeholder||''} />
                    )}
                  </div>
                ))}
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button className="btn btn-primary" data-bs-dismiss="modal" onClick={()=>onSave(draft)}>{draft?._id?'Update':'Create'}</button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function AdminDashboard(){
  const { admin, logout } = useAdminAuth();
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [shows, setShows] = useState([]);
  const [bookings, setBookings] = useState([]);

  const load = async ()=>{
    const [m,t,s,b] = await Promise.all([
      api('/api/admin/movies', {auth:'admin'}),
      api('/api/admin/theatres', {auth:'admin'}),
      api('/api/admin/shows', {auth:'admin'}),
      api('/api/admin/bookings', {auth:'admin'}),
    ]);
    setMovies(m); setTheatres(t); setShows(s); setBookings(b);
  };

  useEffect(()=>{ load().catch(console.error); }, []);

  const saveMovie = async (draft)=>{
    const body = {...draft, featured: String(draft.featured).toLowerCase()==='true' || draft.featured===true };
    if(draft._id) await api('/api/admin/movies/'+draft._id, { method:'PUT', body, auth:'admin' });
    else await api('/api/admin/movies', { method:'POST', body, auth:'admin' });
    load();
  };
  const deleteMovie = async (id)=>{ await api('/api/admin/movies/'+id, { method:'DELETE', auth:'admin' }); load(); };

  const saveTheatre = async (draft)=>{
    if(draft._id) await api('/api/admin/theatres/'+draft._id, { method:'PUT', body:draft, auth:'admin' });
    else await api('/api/admin/theatres', { method:'POST', body:draft, auth:'admin' });
    load();
  };
  const deleteTheatre = async (id)=>{ await api('/api/admin/theatres/'+id, { method:'DELETE', auth:'admin' }); load(); };

  const saveShow = async (draft)=>{
    const body = { ...draft, times: typeof draft.times==='string' ? draft.times.split(',').map(s=>s.trim()).filter(Boolean) : draft.times };
    if(draft._id) await api('/api/admin/shows/'+draft._id, { method:'PUT', body, auth:'admin' });
    else await api('/api/admin/shows', { method:'POST', body, auth:'admin' });
    load();
  };
  const deleteShow = async (id)=>{ await api('/api/admin/shows/'+id, { method:'DELETE', auth:'admin' }); load(); };

  const cancelBooking = async (ticketId)=>{
    await api('/api/admin/bookings/'+ticketId, { method:'DELETE', auth:'admin' });
    load();
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Admin Dashboard</h3>
        <div className="d-flex align-items-center gap-2">
          <span className="text-secondary">Logged in as <b>{admin?.username}</b></span>
          <button className="btn btn-outline-light btn-sm" onClick={logout}>Logout</button>
        </div>
      </div>

      <Crud title="Movies" data={movies} onSave={saveMovie} onDelete={deleteMovie}
        cols={[
          {key:'title',label:'Title'},
          {key:'language',label:'Lang'},
          {key:'certificate',label:'Cert'},
          {key:'genres',label:'Genres', array:true},
          {key:'featured',label:'Featured'},
          {key:'posterUrl',label:'Poster URL'},
        ]}
      />

      <Crud title="Theatres" data={theatres} onSave={saveTheatre} onDelete={deleteTheatre}
        cols={[
          {key:'name',label:'Name'},
          {key:'city',label:'City'},
          {key:'address',label:'Address'},
          {key:'capacity',label:'Capacity'},
        ]}
      />

      <Crud
        title="Shows"
        data={shows}
        onSave={saveShow}
        onDelete={deleteShow}
        cols={[
          {
            key: 'movieId',
            label: 'Movie',
            type: 'select',
            options: movies.map(m => ({ value: m._id, label: m.title })),
            render: (val, row) => row.movieTitle || ''
          },
          {
            key: 'theatreId',
            label: 'Theatre',
            type: 'select',
            options: theatres.map(t => ({ value: t._id, label: t.name })),
            render: (val, row) => row.theatreName || ''
          },
          { key: 'showDate', label: 'Date (YYYY-MM-DD)' },
          { key: 'times', label: 'Times (comma sep)', array: true },
          { key: 'price', label: 'Price' },
        ]}
      />

      <div className="card">
        <div className="card-body">
          <h5>Bookings</h5>
          <div className="table-responsive">
            <table className="table table-sm table-dark align-middle">
              <thead><tr><th>Ticket</th><th>Customer</th><th>Movie</th><th>Theatre</th><th>Show</th><th>Qty</th><th>Status</th><th></th></tr></thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id}>
                    <td>{b.ticketId}</td>
                    <td>{b.customerName} ({b.customerMobileNo})</td>
                    <td>{b.movieTitle}</td>
                    <td>{b.theatreName}</td>
                    <td>{b.showDate} {b.showTime}</td>
                    <td>{b.numberOfTickets}</td>
                    <td>{b.status}</td>
                    <td className="text-end"><button className="btn btn-sm btn-outline-danger" onClick={()=>cancelBooking(b.ticketId)}>Cancel</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}
