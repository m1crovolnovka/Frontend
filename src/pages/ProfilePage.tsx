import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { userService } from '../api/userService';
import { tokenService } from '../api/tokenService';
import UserInfo from '../components/Profile/UserInfo';
import PaymentCardItem from '../components/Profile/PaymentCardItem';

const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<{ text: string, type: string } | null>(null);

  const userData = tokenService.getUserData();
  const userId = userData?.user_id;

  const loadData = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await userService.getProfile(userId);
      setProfile(data);
    } catch (err) {
      console.error("Error loading profile:", err);
      setStatusMsg({ text: 'Failed to load profile data', type: 'danger' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [userId]);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this card?")) return;

    try {
      await userService.deleteCard(id);
      setStatusMsg({ text: 'Card deleted successfully', type: 'success' });
      
      setProfile((prev: any) => ({
        ...prev,
        paymentCards: prev.paymentCards.filter((c: any) => c.id !== id)
      }));

      setTimeout(() => setStatusMsg(null), 3000);
    } catch (err) {
      setStatusMsg({ text: 'Error deleting card', type: 'danger' });
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 text-white">
        <div className="spinner-border text-light me-3" role="status"></div>
        <span>Loading profile...</span>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {statusMsg && (
        <div className={`alert alert-${statusMsg.type} rounded-pill text-center mb-4 border-0 shadow-sm`}>
          {statusMsg.text}
        </div>
      )}

      <div className="mb-5">
        <UserInfo user={profile} />
      </div>

      <hr className="my-5 opacity-25 text-white" />

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="text-white fw-bold m-0">Payment Methods</h3>
          <p className="text-white-50 small m-0">Manage your saved cards for faster checkout</p>
        </div>
        
        {(profile?.paymentCards?.length || 0) < 5 && (
          <button 
            className="btn btn-light px-4 fw-bold shadow-sm rounded-pill"
            onClick={() => navigate('/profile/cards/add')}
          >
            <i className="bi bi-plus-lg me-2"></i> Add Card
          </button>
        )}
      </div>

      <div className="row row-cols-1 row-cols-md-2 g-4">
        {profile?.paymentCards?.map((card: any) => (
          <div className="col" key={card.id}>
            <PaymentCardItem 
              card={card}
              onDelete={handleDelete} onToggleStatus={function (): void {
                throw new Error('Function not implemented.');
              } }            
            />
          </div>
        ))}

        {(!profile?.paymentCards || profile.paymentCards.length === 0) && (
          <div className="col-12">
            <div className="card border-0 rounded-4 bg-dark bg-opacity-25 text-center py-5">
               <div className="card-body text-white opacity-50">
                  <i className="bi bi-credit-card-2-back display-1 mb-3 d-block"></i>
                  <h4>No saved cards yet</h4>
                  <p>Add your first card to start shopping</p>
               </div>
            </div>
          </div>
        )}
      </div>

      {profile?.paymentCards?.length >= 5 && (
        <div className="mt-4 text-center">
          <span className="badge bg-secondary rounded-pill fw-normal opacity-75">
            <i className="bi bi-info-circle me-2"></i>
            You have reached the limit of 5 payment cards.
          </span>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;