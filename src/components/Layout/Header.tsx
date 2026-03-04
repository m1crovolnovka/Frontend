import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { tokenService } from '../../api/tokenService';
import { useCart } from '../../context/CartContext';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const user = tokenService.getUserData();
  const [searchTerm, setSearchTerm] = useState('');
const { totalCount } = useCart();

  const handleLogout = () => {
    tokenService.removeTokens();
    navigate('/auth');
  };

  const handleSearch = (e: React.FormEvent) => {
  e.preventDefault();
  navigate(`catalog/?search=${searchTerm}`);
};

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top shadow-sm" style={{ backgroundColor: '#0a192f', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3 " to="/">
          PrimeTools
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item"><Link className="nav-link text-white" to="/catalog">Catalog</Link></li>
            {user?.role == "ADMIN" && (
            <li className="nav-item"><Link className="nav-link text-white" to="/item/add">Add Item</Link></li>
            )}
            {user?.role == "ADMIN" && (
            <li className="nav-item"><Link className="nav-link text-white" to="/admin/users">Users Panel</Link></li>
            )}
            <li className="nav-item"><Link className="nav-link text-white" to="/orders">Orders</Link></li>
          </ul>

          <form className="d-flex me-lg-4 w-100" style={{ maxWidth: '400px' }} onSubmit={handleSearch}>
            <input 
              className="form-control me-2 border-0 rounded-pill" 
              type="search" 
              placeholder="Search tools..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>

          <div className="d-flex align-items-center gap-3">
            <Link to="/cart" className="btn position-relative me-3" style={{ color: 'white' }}>
              <i className="bi bi-cart3 fs-4"></i>
              {totalCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {totalCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="dropdown">
                <button className="btn btn-primary rounded-pill dropdown-toggle" type="button" data-bs-toggle="dropdown">
                  {user.role === 'ADMIN' ? 'Admin' : 'Profile'}
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow">
                  <li><Link className="dropdown-item" to="/profile">Settings</Link></li>
                  <li><button className="dropdown-item text-danger" onClick={handleLogout}>Log out</button></li>
                </ul>
              </div>
            ) : (
              <Link to="/auth" className="btn btn-primary rounded-pill px-4">Sign In</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;