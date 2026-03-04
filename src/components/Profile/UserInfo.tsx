import React from 'react';
import { useNavigate } from 'react-router-dom';

const UserInfo: React.FC<{ user: any }> = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="card border-0 rounded-4 p-4 shadow-sm mb-5" style={{ backgroundColor: '#ffffff', color: '#0a192f' }}>
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex gap-5 align-items-center flex-grow-1">
          <div>
            <label className="small opacity-50 d-block text-uppercase fw-bold">Name</label>
            <span className="fw-bold fs-5">{user.name}</span>
          </div>
          <div>
            <label className="small opacity-50 d-block text-uppercase fw-bold">Surname</label>
            <span className="fw-bold fs-5">{user.surname}</span>
          </div>
          <div>
            <label className="small opacity-50 d-block text-uppercase fw-bold">Email</label>
            <span className="fw-bold fs-5">{user.email}</span>
          </div>
          <div>
            <label className="small opacity-50 d-block text-uppercase fw-bold">Birth Date</label>
            <span className="fw-bold fs-5">{user.birthDate}</span>
          </div>
        </div>

        <button 
          className="btn btn-dark px-4 fw-bold"
          style={{ backgroundColor: '#0a192f' }}
          onClick={() => navigate('/profile/edit')}
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default UserInfo;