export default function Footer(){
  return (
    <div className="footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-4">
            <h5>🎬 TMS </h5>
            <p className="text-secondary">Find movies, theatres and showtimes near you.</p>
          </div>
          <div className="col-md-4">
            <h6 className="text-secondary">Links</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="link-light">About</a></li>
              <li><a href="#" className="link-light">Support</a></li>
              <li><a href="#" className="link-light">Terms</a></li>
            </ul>
          </div>
          <div className="col-md-4">
            <h6 className="text-secondary">Newsletter</h6>
            <div className="d-flex gap-2">
              <input className="form-control" placeholder="Email address" />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
