import { useEffect, useState } from 'react';
import { api } from '../api';
import { Link, useSearchParams } from 'react-router-dom';

export default function Home(){
  const [movies, setMovies] = useState([]);
  const [params] = useSearchParams();
  const q = params.get('q') || '';

  useEffect(()=>{
    api('/api/featured'+(q?`?q=${encodeURIComponent(q)}`:''))
      .then(setMovies).catch(err => console.error(err));
  }, [q]);

  return (
    <>
      <div className="hero">
        <div className="container">
          <h2 className="mb-2">Now Showing</h2>
          <p className="text-secondary">Discover featured titles and book tickets in a few taps.</p>
        </div>
      </div>
      <div className="row g-4 mt-1">
        {movies.map(m => (
          <div className="col-6 col-md-4 col-lg-3" key={m._id}>
            <div className="card h-100">
              <img src={m.posterUrl || 'https://placehold.co/400x600?text=Poster'} className="card-img-top movie-poster" />
              <div className="card-body d-flex flex-column">
                <h6 className="card-title">{m.title}</h6>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="badge bg-secondary">{m.language || 'N/A'}</span>
                  <Link to={`/shows?movieId=${m._id}`} className="btn btn-sm btn-primary">Book</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        {movies.length === 0 && <div className="text-center text-secondary">No movies found.</div>}
      </div>
    </>
  );
}
