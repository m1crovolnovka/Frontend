import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { userService } from '../api/userService';
import UserProfileForm from '../components/Profile/UserProfileForm';

const AdminEditUserPage: React.FC = () => {
  const { id } = useParams<{ id: string }>(); 
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      userService.getProfile(id)
        .then(data => {
          setUserProfile(data);
          setLoading(false);
        })
        .catch(err => {
          console.error("User not found", err);
          navigate('/admin/users');
        });
    }
  }, [id, navigate]);

  const handleSave = async (formData: any) => {
    if (id) {
      await userService.updateProfile(id, formData);
      navigate('/admin/users');
    }
  };

  if (loading) return <div className="text-center py-5 text-white">Loading user data...</div>;

  return (
    <div className="container py-5">
      <div className="d-flex align-items-center mb-4">

        <h2 className="text-white fw-bold m-0">Edit User Account</h2>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <UserProfileForm 
            title={`Editing Profile: ${userProfile?.email}`}
            initialData={userProfile}
            onSubmit={handleSave}
            onCancel={() => navigate('/admin/users')}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminEditUserPage;