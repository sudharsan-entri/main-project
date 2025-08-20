import { useEffect, useState } from 'react';
import { api } from '../api';
import { useSearchParams, useNavigate } from 'react-router-dom';

export default function Shows(){
  const [params] = useSearchParams();
  const [shows, setShows] = useState([]);
  const [date, setDate] = useState(()=> new Date().toISOString().slice(0,10));
  const [city, setCity] = useState('');
  const movieId = params.get('movieId') || '';
  const nav = useNavigate();

  useEffect(()=>{
    const qs = new URLSearchParams({ movieId, date, ...(city?{city}:{}) }).toString();
    api('/api/shows?'+qs).then(setShows).catch(err=> console.error(err));
  }, [movieId, date, city]);

  const onSelect = (s, time)=>{ nav('/preview', { state: { showId: s._id, show: s, time } }); };

  return (
    <div>
      <div className="d-flex gap-2 flex-wrap mb-3">
        <input type="date" className="form-control" style={{maxWidth: 220}} value={date} onChange={e=>setDate(e.target.value)} />
        <input className="form-control" style={{maxWidth: 280}} placeholder="City (optional)" value={city} onChange={e=>setCity(e.target.value)} />
      </div>
      {shows.map(s => (
        <div className="card mb-3" key={s._id}>
          <div className="card-body">
            <h5 className="card-title">{s.movieId?.title} <span className="text-secondary fs-6">({s.theatreId?.name}, {s.theatreId?.city})</span></h5>
            <div className="d-flex flex-wrap gap-2">
              {s.times.map(t => (
                <button key={t} className="btn btn-outline-light btn-sm" onClick={()=>onSelect(s, t)}>{t}</button>
              ))}
            </div>
          </div>
        </div>
      ))}
      {shows.length === 0 && <div className="text-secondary">No shows found for selection.</div>}
    </div>
  );
}
