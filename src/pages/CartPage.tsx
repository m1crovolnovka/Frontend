import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import '../components/Cart/CartPage.css'

const CartPage: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [selectedIds, setSelectedIds] = useState<string[]>(cart.map(i => i.id));
  const navigate = useNavigate();

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    if (selectedIds.length === cart.length) setSelectedIds([]);
    else setSelectedIds(cart.map(i => i.id));
  };

  const selectedItems = cart.filter(item => selectedIds.includes(item.id));
  const totalPrice = selectedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = () => {
    if (selectedItems.length > 0) navigate('/checkout', { state: { items: selectedItems, total: totalPrice } });
  };

  const buySingle = (e: React.MouseEvent, item: any) => {
    e.stopPropagation(); 
    navigate('/checkout', { state: { items: [{...item}], total: item.price * item.quantity } });
  };

  if (cart.length === 0) return (
    <div className="container py-5 text-center text-white">
      <h2 className="opacity-50">Cart is empty</h2>
      <Link to="/" className="btn btn-outline-light rounded-pill mt-3">Go to Catalog</Link>
    </div>
  );

  return (
    <div className="container py-5 text-white">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Shopping Cart</h2>
        <div className="d-flex gap-3">
          <button className="px-3 btn-select-text" onClick={toggleAll}>
            {selectedIds.length === cart.length ? 'Deselect All' : 'Select All'}
          </button>
          <button className="btn-select-delete px-3" onClick={clearCart}>
            Clear Cart
          </button>
        </div>
      </div>

      <div className="row">
        <div className="col-lg-8">
          {cart.map(item => {
            const isSelected = selectedIds.includes(item.id);
            return (
              <div 
                key={item.id} 
                className={`cart-card d-flex align-items-center p-3 mb-3 shadow-sm ${isSelected ? 'selected' : ''}`}
                onClick={() => toggleSelect(item.id)}
              >
                <div className="flex-shrink-0 me-3">
                  <div className={`custom-checkbox ${isSelected ? 'active' : ''}`}></div>
                </div>

                <div className="d-flex align-items-center flex-grow-1 min-w-0">
                  <img src={item.photoUrl} alt={item.name} className="cart-img me-3" />
                  <div className="text-truncate" style={{ color: '#0a192f', maxWidth: '150px' }}>
                    <h6 className="mb-0 fw-bold text-truncate">{item.name}</h6>
                    <span className="fw-bold opacity-75">${item.price}</span>
                  </div>
                </div>

                <div className="quantity-box d-flex align-items-center mx-3" onClick={(e) => e.stopPropagation()}>
                  <button className="q-btn" onClick={() => updateQuantity(item.id, -1)}>−</button>
                  <span className="q-val">{item.quantity}</span>
                  <button className="q-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>

                <div className="actions-box d-flex flex-column align-items-center gap-2">
                  <button className="btn-buy" onClick={(e) => buySingle(e, item)}>Buy This</button>
                  <button 
                    className="btn-delete-text" 
                    onClick={(e) => { e.stopPropagation(); removeFromCart(item.id); }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="col-lg-4">
           <div className="p-4 rounded-4 shadow sticky-top" style={{ backgroundColor: '#ffffff', color: '#0a192f', top: '100px' }}>
              <h5 className="fw-bold mb-4">Summary</h5>
              <div className="d-flex justify-content-between mb-2 opacity-75">
                <span>Selected items:</span>
                <span>{selectedItems.length}</span>
              </div>
              <div className="d-flex justify-content-between fs-4 mb-4 fw-bold">
                <span>Total:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <button 
                className="btn w-100 fw-bold py-3" 
                style={{ backgroundColor: '#0a192f', color: 'white',borderRadius: '15px'  }}
                disabled={selectedItems.length === 0}
                onClick={handleCheckout}
              >
                Checkout
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;