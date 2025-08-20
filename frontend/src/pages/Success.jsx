import { useLocation, Link } from 'react-router-dom';

export default function Success(){
  const { state } = useLocation();
  const booking = state?.booking;
  if(!booking) return <div className="text-secondary">No booking data.</div>;
  return (
    <div className="card">
      <div className="card-body">
        <h4>Booking Confirmed 🎉</h4>
        <p>Your ticket ID is <b>{booking.ticketId}</b>.</p>
        <div className="row">
          <div className="col-md-6">
            <ul className="list-group list-group-flush">
              <li className="list-group-item bg-transparent d-flex justify-content-between"><span>Movie</span><b>{booking.movieTitle}</b></li>
              <li className="list-group-item bg-transparent d-flex justify-content-between"><span>Theatre</span><b>{booking.theatreName}</b></li>
              <li className="list-group-item bg-transparent d-flex justify-content-between"><span>Show</span><b>{booking.showDate} {booking.showTime}</b></li>
              <li className="list-group-item bg-transparent d-flex justify-content-between"><span>Tickets</span><b>{booking.numberOfTickets}</b></li>
              <li className="list-group-item bg-transparent d-flex justify-content-between"><span>Status</span><b>{booking.status}</b></li>
            </ul>
          </div>
        </div>
        <div className="mt-3">
          <Link className="btn btn-primary" to="/">Go Home</Link>
        </div>
      </div>
    </div>
  );
}
