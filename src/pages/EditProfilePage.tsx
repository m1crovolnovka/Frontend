import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../api/userService';
import { tokenService } from '../api/tokenService';
import UserProfileForm from '../components/Profile/UserProfileForm';

const EditProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const userId = tokenService.getUserData()?.user_id;

  useEffect(() => {
    if (userId) {
      userService.getProfile(userId).then(setProfile).catch(() => navigate('/profile'));
    }
  }, [userId]);

  const handleUpdate = async (formData: any) => {
    if (userId) {
  await userService.updateProfile(userId, formData);
}
    navigate('/profile');
  };

  if (!profile) return <div className="text-white text-center py-5">Loading...</div>;

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="col-md-6">
        <UserProfileForm 
          title="Edit Your Profile"
          initialData={profile}
          onSubmit={handleUpdate}
          onCancel={() => navigate('/profile')}
        />
      </div>
    </div>
  );
};

export default EditProfilePage;