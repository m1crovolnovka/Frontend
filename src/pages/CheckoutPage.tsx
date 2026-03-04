import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { userService } from '../api/userService';
import { tokenService } from '../api/tokenService';
import { orderService } from '../api/orderService';
import { useCart } from '../context/CartContext';

const CheckoutPage: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const user = tokenService.getUserData();
  const [error, setError] = useState<string | null>(null);
  const { removeFromCart } = useCart();
  const [cards, setCards] = useState<any[]>([]);
  const [selectedCardId, setSelectedCardId] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      userService.getUserCards(user.user_id)
        .then(setCards)
        .finally(() => setLoading(false));
    }
  }, []);

  const handleFinish = async () => {
    setError(null);
    
    if (!selectedCardId) {
      setError("Please select a valid payment card.");
      return;
    }

    try {
      const orderData = {
        userId: user?.user_id,
        items: state?.items.map((i: any) => ({
          itemId: i.id,
          quantity: i.quantity
        }))
      };

      await orderService.createOrder(orderData);
      
      if (state?.items) {
        state.items.forEach((purchasedItem: any) => {
          removeFromCart(purchasedItem.id);
        });
      }

      navigate('/orders');
    } catch (err: any) {
      setError(err.response?.data?.message || "Order failed");
    }
  };

  return (
    <div className="container py-5 text-white">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card border-0 rounded-4 p-4 shadow-lg" style={{ color: '#0a192f' }}>
            {error && (
              <div className="alert alert-danger rounded-4 border-0 mb-4 animate__animated animate__shakeX">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
              </div>
            )}
            
            <div className="mb-3">
              <button 
                className="btn btn-link p-0 text-decoration-none text-muted small" 
                onClick={() => navigate(-1)}
              >
                <i className="bi bi-arrow-left me-1"></i> Back to Cart
              </button>
            </div>

            <h3 className="fw-bold mb-4">Finalize Order</h3>

            <div className="mb-4">
              <label className="fw-bold mb-3 opacity-75">Select Payment Method:</label>
              
              {loading ? (
                <div className="text-center py-3">Loading cards...</div>
              ) : (
                <>
                  {cards.map(card => {
                    const isBlocked = card.active === false;
                    
                    return (
                      <div 
                        key={card.id}
                        className={`card p-3 mb-2 border-2 shadow-sm transition-all ${
                          selectedCardId === card.id ? 'border-primary bg-light' : 'border-light'
                        } ${isBlocked ? 'opacity-50 grayscale' : ''}`}
                        onClick={() => !isBlocked && setSelectedCardId(card.id)}
                        style={{ 
                          cursor: isBlocked ? 'not-allowed' : 'pointer', 
                          transition: '0.2s',
                          filter: isBlocked ? 'grayscale(1)' : 'none' 
                        }}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center">
                            <i className={`bi ${isBlocked ? 'bi-slash-circle text-danger' : 'bi-check-circle-fill'} me-3 ${
                              selectedCardId === card.id ? 'text-primary' : (isBlocked ? '' : 'text-light')
                            }`}></i>
                            <div>
                                <span className="fw-bold d-block">•••• {card.number.slice(-4)}</span>
                                {isBlocked && <span className="badge bg-danger p-1 mt-1" style={{ fontSize: '10px' }}>BLOCKED</span>}
                            </div>
                          </div>
                          <span className="small text-muted text-uppercase">{card.holder}</span>
                        </div>
                      </div>
                    );
                  })}

                  <div className="text-center mt-4">
                    {cards.length < 5 ? (
                      <button 
                        className="btn btn-dark px-4 fw-bold shadow-sm"
                        style={{ backgroundColor: '#0a192f' }}
                        onClick={() => navigate('/profile/cards/add')}
                      >
                        + Add New Card
                      </button>
                    ) : (
                      <div className="small text-muted italic">
                        <i className="bi bi-info-circle me-1"></i>
                        Card limit reached (max 5)
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            <hr className="my-2 opacity-10" />

            <div className="d-flex justify-content-between mb-3 px-1">
              <span className="fw-bold">Total Amount:</span>
              <span className="fw-bold fs-5 text-primary">${state?.total?.toFixed(2) || '0.00'}</span>
            </div>

            <button 
              className="btn w-100 fw-bold py-3 shadow" 
              style={{ backgroundColor: '#0a192f', color: 'white' }} 
              onClick={handleFinish}
              disabled={loading || cards.length === 0 || !selectedCardId}
            >
              Confirm Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;