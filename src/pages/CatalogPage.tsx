import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { itemService, type ItemResponseDto } from '../api/itemService';
import { tokenService } from '../api/tokenService';
import ProductCard from '../components/Catalog/ProductCard';

const CatalogPage: React.FC = () => {
  const [items, setItems] = useState<ItemResponseDto[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sort, setSort] = useState('name,asc');
  const [msg, setMsg] = useState('');


  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  const user = tokenService.getUserData();
  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => {
    fetchItems();
  }, [page, sort]);

  const fetchItems = async () => {
    try {
      const data = await itemService.getAll(page, 12, sort);
      setItems(data.content);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleSearchChange = (val: string) => {
    if (val) {
      setSearchParams({ search: val });
    } else {
      searchParams.delete('search');
      setSearchParams(searchParams);
    }
  };

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container py-5">
      {msg && (
        <div className="position-fixed top-0 start-50 translate-middle-x mt-4 shadow-lg animate__animated animate__fadeInDown" 
             style={{ zIndex: 3000, backgroundColor: '#ffffff', color: '#0a192f', padding: '12px 30px', borderRadius: '50px', fontWeight: 'bold', border: '2px solid #0a192f' }}>
          {msg}
        </div>
      )}

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-end mb-4 gap-3">
        <div>
          <h1 className="text-white fw-bold mb-0" style={{ letterSpacing: '-1.5px' }}>PrimeTools Catalog</h1>
          <p className="text-white opacity-50 mb-0">Premium Industrial Tools & Equipment</p>
        </div>
        
        {isAdmin && (
          <Link to="/item/add" className="btn btn-light fw-bold px-4 rounded-pill shadow-sm">
            + Add New Product
          </Link>
        )}
      </div>

      <div className="row mb-5 align-items-center bg-white bg-opacity-10 p-4 rounded-4 shadow-sm" style={{ backdropFilter: 'blur(10px)' }}>
        <div className="col-md-7">
          <div className="position-relative">
            <input 
              type="text" 
              className="form-control border-0 py-2 px-4 shadow-sm" 
              style={{ borderRadius: '12px', backgroundColor: '#ffffff', color: '#0a192f' }}
              placeholder="Filter by name..." 
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)} 
            />
            <span className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted opacity-50">
              <i className="bi bi-search"></i>
            </span>
          </div>
        </div>
        
        <div className="col-md-5 d-flex align-items-center gap-3">
          <span className="text-white opacity-75 small text-nowrap">Sort by:</span>
          <select 
            className="form-select border-0 py-2 shadow-sm" 
            style={{ borderRadius: '12px', fontSize: '0.9rem', cursor: 'pointer' }}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="name,asc">Name: A - Z</option>
            <option value="name,desc">Name: Z - A</option>
            <option value="price,asc">Price: Low to High</option>
            <option value="price,desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <div className="col animate__animated animate__fadeIn" key={item.id}>
              <ProductCard 
                item={item} 
                onNotify={(m) => { setMsg(m); setTimeout(() => setMsg(''), 2500); }} 
              />
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <div className="py-5 border border-dashed rounded-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <h4 className="text-white opacity-25">No tools matching "{searchQuery}"</h4>
            </div>
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <nav className="mt-5 d-flex justify-content-center align-items-center gap-3">
          <button 
            className="btn btn-outline-light border-0 rounded-circle" 
            style={{ width: '40px', height: '40px' }}
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            ←
          </button>
          
          <div className="d-flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button 
                key={i} 
                className="btn d-flex align-items-center justify-content-center"
                style={{ 
                  borderRadius: '10px',
                  width: '38px',
                  height: '38px',
                  backgroundColor: page === i ? '#ffffff' : 'transparent',
                  color: page === i ? '#0a192f' : '#ffffff',
                  border: page === i ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  fontWeight: 'bold',
                  transition: 'all 0.2s ease'
                }}
                onClick={() => setPage(i)}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button 
            className="btn btn-outline-light border-0 rounded-circle" 
            style={{ width: '40px', height: '40px' }}
            disabled={page === totalPages - 1}
            onClick={() => setPage(page + 1)}
          >
            →
          </button>
        </nav>
      )}
    </div>
  );
};

export default CatalogPage;