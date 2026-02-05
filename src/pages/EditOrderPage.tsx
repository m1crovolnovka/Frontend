import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { orderService } from '../api/orderService';

const EditOrderPage: React.FC = () => {
  const navigate = useNavigate();
  const { state: order } = useLocation();

  if (!order) {
    navigate('/orders');
    return null;
  }

  const [items, setItems] = useState<any[]>(order.items);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuantityChange = (itemId: string, delta: number) => {
    setItems(prev => prev.map(itemObj => {
      if (itemObj.item.id === itemId) {
        const newQty = Math.max(1, itemObj.quantity + delta);
        return { ...itemObj, quantity: newQty };
      }
      return itemObj;
    }));
  };

  const calculateTotal = () => {
    return items.reduce((sum, itemObj) => {
      return sum + (itemObj.item.price * itemObj.quantity);
    }, 0);
  };

  const handleSave = async () => {
    try {
      setIsSubmitting(true);
      
      const updateDto = {
        items: items.map(i => ({
          itemId: i.item.id,
          quantity: i.quantity
        })),
        status: 'CREATED' as const
      };

      await orderService.updateOrder(order.id, updateDto);
      navigate('/orders');
    } catch (err) {
      console.error("Update failed", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-5 text-white">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card border-0 rounded-4 p-4 shadow-lg" style={{ color: '#0a192f' }}>
            
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3">
              <h3 className="fw-bold m-0 text-uppercase" style={{ letterSpacing: '1px' }}>
                Edit Order Details
              </h3>
              <span className="badge bg-dark rounded-pill">Status: CREATED</span>
            </div>

            <div className="mb-4">
              <label className="small fw-bold text-muted text-uppercase mb-3 d-block">Items in Order</label>
              {items.map((itemObj) => (
                <div key={itemObj.id} className="card border-0 bg-light rounded-4 p-3 mb-3">
                  <div className="row align-items-center">
                    <div className="col-md-2 text-center">
                      <img src={itemObj.item.photoUrl} alt="" className="img-fluid rounded" style={{ maxHeight: '60px' }} />
                    </div>
                    <div className="col-md-4">
                      <div className="fw-bold fs-6">{itemObj.item.name}</div>
                      <div className="text-muted small">${itemObj.item.price.toFixed(2)} / unit</div>
                    </div>
                    <div className="col-md-3">
                        <div className="quantity-box d-flex justify-content-center align-items-center mx-3" onClick={(e) => e.stopPropagation()}>
                            <button className="q-btn me-2" onClick={() => handleQuantityChange(itemObj.item.id, -1)}>−</button>
                            <span className="q-val">{itemObj.quantity}</span>
                            <button className="q-btn ms-2" onClick={() => handleQuantityChange(itemObj.item.id, 1)}>+</button>
                        </div>
                    </div>
                    <div className="col-md-3 text-end">
                      <div className="small text-muted text-uppercase" style={{ fontSize: '0.65rem' }}>Total Item Price</div>
                      <div className="fw-bold ">
                        ${(itemObj.item.price * itemObj.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-white rounded-4 p-4 mb-4 d-flex justify-content-between align-items-center shadow"
            style={{ backgroundColor: '#0a192f' }}
            >
              <div>
                <h6 className="m-0small fw-bold">Grand Total Amount</h6>
                <div className="fs-2 fw-bold">${calculateTotal().toFixed(2)}</div>
              </div>
              <i className="bi bi-cart-check fs-1 "></i>
            </div>

            <div className="d-flex gap-3">
              <button 
                className="btn btn-outline-secondary rounded-pill w-50 fw-bold py-2"
                onClick={() => navigate('/orders')}
                disabled={isSubmitting}
              >
                Discard Changes
              </button>
              <button 
                className="btn btn-dark rounded-pill w-50 fw-bold py-2 shadow"
                style={{ backgroundColor: '#0a192f' }}
                onClick={handleSave}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Proccessing...' : 'Update Order'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditOrderPage;