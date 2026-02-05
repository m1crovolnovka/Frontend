import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { userService } from '../api/userService';
import { tokenService } from '../api/tokenService';
import PaymentCardForm from '../components/Profile/PaymentCardForm';

const CardFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const user = tokenService.getUserData();

  const handleSave = async (payload: any) => {
    const finalData = { ...payload, userId: user?.user_id };
    state?.id 
      ? await userService.updateCard(state.id, finalData) 
      : await userService.createCard(finalData);
    navigate('/profile');
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="col-md-5">
        <PaymentCardForm 
          title={state ? "Редактирование карты" : "Добавление новой карты"}
          initialData={state}
          onSubmit={handleSave}
          onCancel={() => navigate('/profile')}
        />
      </div>
    </div>
  );
};

export default CardFormPage;