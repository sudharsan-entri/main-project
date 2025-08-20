import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { api } from '../api';
import { useCustomerAuth } from '../context/auth';

export default function Preview(){
  const { state } = useLocation();
  const nav = useNavigate();
  const { user } = useCustomerAuth();
  const [qty, setQty] = useState(1);
  if(!state || !state.show) return <div className="text-secondary">No selection. Go to Shows and pick a showtime.</div>;

  const { show, time } = state;
  const price = show.price || 0;
  const total = price * qty;

  const onBook = async ()=>{
    try{
      const booking = await api('/api/bookings', { method:'POST', body:{ showId: show._id, showTime: time, numberOfTickets: qty } });
      nav('/success', { state: { booking } });
    }catch(e){ alert(e.message); }
  };

  return (
    <div className="row g-3">
      <div className="col-lg-8">
        <div className="card">
          <div className="card-body">
            <h5>Preview Booking</h5>
            <ul className="list-group list-group-flush">
              <li className="list-group-item bg-transparent d-flex justify-content-between">
                <span>Movie</span><b>{show.movieId?.title}</b>
              </li>
              <li className="list-group-item bg-transparent d-flex justify-content-between">
                <span>Theatre</span><b>{show.theatreId?.name} ({show.theatreId?.city})</b>
              </li>
              <li className="list-group-item bg-transparent d-flex justify-content-between">
                <span>Show</span><b>{show.showDate} {time}</b>
              </li>
              <li className="list-group-item bg-transparent d-flex justify-content-between align-items-center">
                <span>Tickets</span>
                <div className="d-flex align-items-center gap-2">
                  <button className="btn btn-outline-light btn-sm" onClick={()=>setQty(q=>Math.max(1,q-1))}>-</button>
                  <input className="form-control text-center" style={{width:80}} value={qty} onChange={e=>setQty(Math.max(1, Number(e.target.value)||1))} />
                  <button className="btn btn-outline-light btn-sm" onClick={()=>setQty(q=>q+1)}>+</button>
                </div>
              </li>
              <li className="list-group-item bg-transparent d-flex justify-content-between">
                <span>Price</span><b>₹ {price} x {qty}</b>
              </li>
              <li className="list-group-item bg-transparent d-flex justify-content-between">
                <span>Total</span><b>₹ {total}</b>
              </li>
            </ul>
            <div className="mt-3">
              {user?.email ? <small className="text-secondary">Ticket copy will be emailed to <b>{user.email}</b></small> : <small className="text-warning">Add your email during login to receive ticket by email.</small>}
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4">
        <div className="card h-100">
          <div className="card-body d-grid gap-2">
            <button className="btn btn-primary" onClick={onBook}>Book Tickets</button>
            <button className="btn btn-outline-light" onClick={()=>nav('/shows?movieId='+show.movieId?._id)}>Back</button>
          </div>
        </div>
      </div>
    </div>
  );
}
