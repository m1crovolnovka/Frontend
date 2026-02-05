import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { itemService } from '../api/itemService'; 

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [topItems, setTopItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    itemService.getAll(0, 8, "name,asc")
      .then(res => setTopItems(res.content || []))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container py-4">
      <div className="mb-5">
        <h1 className="display-4 fw-bold text-white" style={{ letterSpacing: '-1px' }}>
          PrimeTools
        </h1>
      </div>

      <div className="card border-0 rounded-5 overflow-hidden mb-5 shadow-lg" 
           style={{ background: 'linear-gradient(90deg, #0a192f 0%, #172a45 100%)', color: 'white' }}>
        <div className="card-body p-5 d-flex flex-column align-items-start justify-content-center" style={{ minHeight: '350px' }}>
          <h2 className="display-5 fw-bold mb-3">Professional gear for your projects</h2>
          <p className="fs-5 opacity-75 mb-4 col-lg-6">
            Get the best tools with a lifetime guarantee. High-quality equipment for professionals and hobbyists alike.
          </p>
          <button 
            className="btn btn-primary btn-lg rounded-pill px-5 fw-bold shadow"
            onClick={() => navigate('/catalog')}
          >
            Go To Catalog <i className="bi bi-arrow-right ms-2"></i>
          </button>
        </div>
      </div>

      <div className="mb-4 d-flex align-items-center justify-content-between">
        <h3 className="text-white fw-bold m-0">Top Sales</h3>
      </div>

      {loading ? (
        <div className="text-center py-5 text-white">Loading best tools...</div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
          {topItems.map((item) => (
            <div className="col" key={item.id}>
              <div className="card h-100 border-0 rounded-4 shadow-sm overflow-hidden" 
                   style={{ transition: 'transform 0.2s', cursor: 'pointer' }}
                   onClick={() => navigate(`/catalog`)}
                   onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                   onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                
                <div className="p-3 bg-white text-center">
                  <img src={item.photoUrl} alt={item.name} className="img-fluid" style={{ height: '160px', objectFit: 'contain' }} />
                </div>
                
                <div className="card-body bg-dark text-white p-3">
                  <h6 className="fw-bold mb-1 text-truncate">{item.name}</h6>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className="fs-5 fw-bold ">${item.price.toFixed(2)}</span>
                    <button className="btn btn-sm btn-outline-light rounded-circle">
                      <i className="bi bi-cart-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-5">
        <button className="btn btn-dark text-white text-decoration-none" style={{ backgroundColor: '#0a192f' }} onClick={() => navigate('/catalog')}>
          View all products <i className="bi bi-chevron-right"></i>
        </button>
      </div>
    </div>
  );
};

export default HomePage;