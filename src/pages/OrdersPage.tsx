import React, { useEffect, useState } from 'react';
import { tokenService } from '../api/tokenService';
import { useNavigate } from 'react-router-dom';
import { orderService } from '../api/orderService';

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const user = tokenService.getUserData();
  const navigate = useNavigate();

 const fetchOrders = async () => {
  if (!user?.user_id) return; 

  try {
    setLoading(true);
    const data = await orderService.getUserOrders(user.user_id);
    setOrders(data.content || []);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

const handleDelete = async (id: string) => {
  try {
    await orderService.deleteOrder(id);
    setOrders(prev => prev.filter(o => o.id !== id));
  } catch (err) {
    console.error("Delete failed");
  }
};

  useEffect(() => { fetchOrders(); }, []);


  const getStatusBadge = (status: string) => {
    const colors: any = { 
      CREATED: 'bg-info', 
      PROCESSING: 'bg-warning text-dark', 
      COMPLETED: 'bg-success', 
      CANCELED: 'bg-danger' 
    };
    return <span className={`badge rounded-pill ${colors[status] || 'bg-secondary'}`}>{status}</span>;
  };

  if (loading) return <div className="text-center py-5 text-white">Loading history...</div>;

  return (
    <div className="container py-5 text-white">
      <h2 className="fw-bold mb-5">Order History</h2>
      
      {orders.length === 0 ? (
        <p className="opacity-50 text-center">No orders found.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} className="card border-0 rounded-4 p-4 mb-4 shadow-sm" style={{ color: '#0a192f' }}>
            <div className="d-flex justify-content-between align-items-start mb-4 border-bottom pb-3">
              <div>
                <h5 className="fw-bold mb-0">Order</h5>
                <small className="text-muted">Placed on: {new Date(order.createdAt).toLocaleString()}</small>
              </div>
              <div className="d-flex align-items-center gap-3">
                {getStatusBadge(order.status)}
                <div className="d-flex gap-2">
                  <button 
                    className="btn btn-sm btn-dark rounded-circle"
                    style={{ backgroundColor: '#0a192f' }}
                    onClick={() => navigate(`/orders/edit/${order.id}`, { state: order })}
                  >
                    <i className="bi bi-pencil"></i>
                  </button>
                  <button 
                    className="btn btn-sm btn-outline-dark rounded-circle"
                    onClick={() => handleDelete(order.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="row g-3">
              <div className="col-md-8">
                <h6 className="fw-bold opacity-75">Items</h6>
                {order.items.map((itemObj: any) => (
                  <div key={itemObj.id} className="d-flex justify-content-between align-items-center mb-2 p-2 bg-light rounded-3">
                    <div className="d-flex align-items-center gap-3">
                      <img src={itemObj.item.photoUrl || 'placeholder.png'} alt="" style={{width: '40px'}} />
                      <div>
                        <div className="fw-bold small">{itemObj.item.name}</div>
                        <div className="small text-muted">Qty: {itemObj.quantity}</div>
                      </div>
                    </div>
                    <div className="fw-bold">${(itemObj.item.price * itemObj.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="col-md-4 border-start ps-4">
                <h6 className="fw-bold opacity-75">Summary</h6>
                <div className="d-flex justify-content-between mb-1">
                  <span>Total Price:</span>
                  <span className="fw-bold text-primary fs-5">${order.totalPrice.toFixed(2)}</span>
                </div>
                <div className="small mt-3 text-muted">
                   <i className="bi bi-person me-2"></i>
                   {order.user.name} {order.user.surname}
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default OrdersPage;