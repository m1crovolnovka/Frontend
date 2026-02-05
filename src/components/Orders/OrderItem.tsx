import React from 'react';

const OrderItem: React.FC<{ order: any }> = ({ order }) => {
  const statusColor = order.status === 'COMPLETED' ? 'success' : order.status === 'PENDING' ? 'warning' : 'danger';

  return (
    <div className="card border-0 rounded-4 p-3 mb-3 d-flex flex-md-row align-items-center justify-content-between shadow-sm" 
         style={{ backgroundColor: '#ffffff', color: '#0a192f' }}>
      <div className="d-flex align-items-center gap-3">
        <div className={`p-2 rounded-circle bg-${statusColor} bg-opacity-10 text-${statusColor}`}>
          <i className="bi bi-box-seam fs-4"></i>
        </div>
        <div>
          <h6 className="mb-0 fw-bold text-uppercase">Order #{order.id.substring(0, 8)}</h6>
          <span className="small opacity-50">{new Date(order.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
      <div className="fw-bold fs-5">${order.totalPrice}</div>
      <div className={`badge rounded-pill bg-${statusColor} px-3 py-2`}>{order.status}</div>
      <button className="btn btn-sm btn-outline-dark rounded-pill px-4 fw-bold">DETAILS</button>
    </div>
  );
};

export default OrderItem;