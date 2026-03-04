import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { adminCardService } from '../api/userService';
import PaymentCardForm from '../components/Profile/PaymentCardForm'; 

const AdminUserCardsPage: React.FC = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [showModal, setShowModal] = useState(false);
  const [editingCard, setEditingCard] = useState<any>(null);

  const loadCards = async () => {
    if (userId) {
      try {
        const res = await adminCardService.getUserCards(userId);
        setCards(res.data);
      } catch (err) {
        console.error("Failed to load cards", err);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    loadCards();
  }, [userId]);

  const handleToggleStatus = async (card: any) => {
    try {
      if (card.active) await adminCardService.deactivate(card.id);
      else await adminCardService.activate(card.id);
      loadCards();
    } catch (err) {
      alert("Error changing status");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this card?")) {
      try {
        await adminCardService.delete(id);
        setCards(prev => prev.filter(c => c.id !== id));
      } catch (err) {
        alert("Failed to delete card");
      }
    }
  };

  const handleUpdate = async (updatedData: any) => {
    if (editingCard && userId) {
      try {
        await adminCardService.update(editingCard.id, { ...updatedData, userId });
        setShowModal(false);
        loadCards();
      } catch (err) {
        throw err; 
      }
    }
  };

  if (loading) return <div className="text-center py-5 text-white">Loading card data...</div>;

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center mb-5">
        <button className="btn btn-light rounded-circle me-3 shadow-sm" onClick={() => navigate(-1)}>
          <i className="bi bi-arrow-left"></i>
        </button>
        <h2 className="fw-bold text-white m-0">Card Management</h2>
      </div>

      <div className="row g-4">
        {cards.length === 0 ? (
          <div className="col-12 text-center py-5">
            <div className="text-white opacity-50">
              <i className="bi bi-credit-card-2-front display-1"></i>
              <p className="mt-3 fs-5">This user has no linked payment cards.</p>
            </div>
          </div>
        ) : (
          cards.map(card => (
            <div className="col-xl-4 col-md-6" key={card.id}>
              <div className="card border-0 rounded-4 shadow-lg overflow-hidden h-100">
  
                <div className="p-4 text-white" 
                     style={{ background: card.active 
                        ? 'linear-gradient(135deg, #000000 0%, #0a58ca 100%)' 
                        : 'linear-gradient(135deg, #6c757d 0%, #495057 100%)' }}>
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <i className="bi bi-chip fs-1"></i>
                    <span className="badge bg-white text-dark rounded-pill shadow-sm">
                      {card.active ? 'ACTIVE' : 'INACTIVE'}
                    </span>
                  </div>
                  <div className="fs-4 fw-bold mb-3" style={{ letterSpacing: '2px' }}>
                    **** **** **** {card.number ? card.number.slice(-4) : '****'}
                  </div>
                  <div className="d-flex justify-content-between small opacity-75 text-uppercase">
                    <span>{card.holder}</span>
                    <span>{card.expirationDate}</span>
                  </div>
                </div>

                <div className="card-body bg-white p-4">
                  <h6 className="text-uppercase fw-bold text-muted mb-3 small">Admin Controls</h6>
                  <div className="d-grid gap-2">
                    <button 
                      className="btn btn-dark fw-bold btn-sm" 
                      onClick={() => { setEditingCard(card); setShowModal(true); }}
                      style={{ backgroundColor: '#0a192f'}} 
                    >
                         Edit Data
                    </button>
                    
                    <button className="btn btn-dark fw-bold btn-sm" onClick={() => handleToggleStatus(card)}>
                      <i className={`bi ${card.active ? 'bi-lock' : 'bi-unlock'} me-2`}></i>
                      {card.active ? 'Deactivate Card' : 'Activate Card'}
                    </button>
                    
                    <button 
                      className="btn btn-dark fw-bold btn-sm"
                      style={{ backgroundColor: '#0a192f'}} 
                      onClick={() => handleDelete(card.id)}
                    >
                      <i className="bi bi-trash3 me-2"></i> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <>
            <div 
            className="modal-backdrop fade show" 
            style={{ zIndex: 1040 }}
            onClick={() => setShowModal(false)} 
            />

            <div 
            className="modal d-block" 
            tabIndex={-1} 
            style={{ zIndex: 1050, pointerEvents: 'none' }} 
            >
            <div className="modal-dialog modal-dialog-centered" style={{ pointerEvents: 'all' }}> 
                <div className="modal-content border-0 bg-transparent">
                <PaymentCardForm 
                    title="Edit Card (Admin)"
                    initialData={editingCard}
                    onSubmit={handleUpdate}
                    onCancel={() => setShowModal(false)}
                />
                </div>
            </div>
            </div>
        </>
        )}
    </div>
  );
};

export default AdminUserCardsPage;