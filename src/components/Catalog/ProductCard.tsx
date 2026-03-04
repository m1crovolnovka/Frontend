import React from 'react';
import { Link } from 'react-router-dom';
import type { ItemResponseDto } from '../../api/itemService';
import { tokenService } from '../../api/tokenService';
import './ProductCard.css'; // Не забудь создать этот CSS файл
import { useCart } from '../../context/CartContext';

interface Props { item: ItemResponseDto; onNotify: (m: string) => void; }

const ProductCard: React.FC<Props> = ({ item, onNotify }) => {
  const user = tokenService.getUserData();
    const { addToCart } = useCart();
  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="card h-100 border-0 rounded-4 overflow-hidden shadow-sm" style={{ backgroundColor: '#ffffff' }}>
      <div style={{ height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <img 
          src={item.photoUrl || 'https://via.placeholder.com/200'} 
          alt={item.name} 
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} 
        />
      </div>
      
      <div className="card-body d-flex flex-column pt-0" style={{ color: '#0a192f' }}>
        <h6 className="text-uppercase fw-bold mb-1" style={{ fontSize: '0.9rem' }}>{item.name}</h6>
        <p className="fw-light mb-3" style={{ fontSize: '1.2rem' }}>${item.price}</p>
        
        <div className="mt-auto">
          {isAdmin ? (
            <Link to={`/item/edit/${item.id}`} className="btn custom-hover-btn w-100 fw-bold py-2">
              Edit Product
            </Link>
          ) : (
            <button 
            className="btn custom-hover-btn w-100 fw-bold py-2"
              onClick={() => { 
                addToCart(item); 
                onNotify(`${item.name} added!`); 
              }}
            >
              Add To Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;