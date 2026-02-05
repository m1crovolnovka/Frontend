import React from 'react';
import { useNavigate } from 'react-router-dom';

interface PaymentCardItemProps {
  card: any;
  onDelete: (id: string) => void;
  onToggleStatus: (card: any) => void; 
}

const PaymentCardItem: React.FC<PaymentCardItemProps> = ({ card, onDelete }) => {
  const navigate = useNavigate();
  const lastFour = card.number.slice(-4);
  const isBlocked = card.active === false;

  return (
    <div className={`card border-0 rounded-4 p-4 shadow-sm h-100 transition-all ${isBlocked ? 'opacity-75' : ''}`} 
         style={{ 
           background: isBlocked 
            ? 'linear-gradient(135deg, #2c3e50 0%, #000000 100%)' 
            : 'linear-gradient(135deg, #0a192f 0%, #1e3a5f 100%)', 
           color: 'white',
           filter: isBlocked ? 'grayscale(0.5)' : 'none'
         }}>
      
      <div className="d-flex justify-content-between align-items-start mb-4">
        <div className="d-flex align-items-center">
          <i className={`bi ${isBlocked ? 'bi-credit-card-2-front text-secondary' : 'bi-credit-card-2-front-fill'} fs-1`}></i>
          {isBlocked && <span className="badge bg-danger ms-3 shadow-sm">BLOCKED</span>}
        </div>
        
        <div className="d-flex gap-2">
            <button 
            className="btn btn-sm btn-light rounded-circle shadow-sm" 
            title="Edit Card"
            onClick={() => navigate(`/profile/cards/edit/${card.id}`, { state: card })}
            disabled={isBlocked} 
          >
            <i className={`bi bi-pencil-fill text-dark`}></i>
          </button>

          <button 
            className="btn btn-sm btn-danger rounded-circle shadow-sm" 
            title="Delete Card"
            onClick={() => onDelete(card.id)}
          >
            <i className="bi bi-trash-fill"></i>
          </button>
        </div>
      </div>

      <div className={`fs-3 fw-bold mb-3 ${isBlocked ? 'text-secondary' : ''}`} style={{ letterSpacing: '4px' }}>
        •••• •••• •••• {lastFour}
      </div>

      <div className="d-flex justify-content-between mt-auto">
        <div>
          <small className="opacity-50 text-uppercase d-block" style={{ fontSize: '0.7rem' }}>Holder</small>
          <span className={`fw-bold ${isBlocked ? 'text-secondary' : ''}`}>{card.holder.toUpperCase()}</span>
        </div>
        <div className="text-end">
          <small className="opacity-50 text-uppercase d-block" style={{ fontSize: '0.7rem' }}>Expires</small>
          <span className={`fw-bold ${isBlocked ? 'text-secondary' : ''}`}>{card.expirationDate}</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentCardItem;