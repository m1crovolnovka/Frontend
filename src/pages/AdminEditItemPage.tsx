import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { itemService, type ItemResponseDto } from '../api/itemService';
import ItemForm from '../components/Admin/ItemForm';

const AdminEditItemPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [item, setItem] = useState<ItemResponseDto | null>(null);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'danger' } | null>(null);

  const showMsg = (text: string, type: 'success' | 'danger') => setMessage({ text, type });

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
    if (id) {
      itemService.getById(id)
        .then(setItem)
        .catch(() => showMsg('Failed to load item data', 'danger'));
    }
  }, [id]);

  const handleUpdate = async (data: any) => {
    if (!id) return;
    
    try {
      await itemService.update(id, data);
      showMsg('Success: Product updated! Redirecting...', 'success');
      
      setTimeout(() => navigate('/catalog'), 1500);
    } catch (err) {
      showMsg('Error: Could not save changes', 'danger');
    }
  };

  if (!item && !message) {
    return <div className="text-center py-5 text-white">Loading tool data...</div>;
  }

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="col-md-6 text-center">
        
        {message && (
          <div className={`alert alert-${message.type} shadow-sm mb-4 animate__animated animate__fadeInDown`} role="alert">
            {message.text}
          </div>
        )}

        {item && (
          <ItemForm 
            initialData={item} 
            title="Update Product Details" 
            buttonText="SAVE CHANGES" 
            onSubmit={handleUpdate} 
          />
        )}
        
        <div className="mt-4 d-flex justify-content-between align-items-center">
          <Link to="/catalog" className="btn buttonBackForm px-4 btn-sm">
           <i className="bi bi-arrow-left me-2"></i>
            Back to Catalog
          </Link>
          <Link to="/item/add" className="btn buttonBackForm px-4 btn-sm">
            Create New Item 
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
        
      </div>
    </div>
  );
};

export default AdminEditItemPage;