import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'; 
import { itemService, type ItemRequestDto } from '../api/itemService';
import ItemForm from '../components/Admin/ItemForm';
import '../components/Admin/ItemForm.css';

const AdminAddItemPage: React.FC = () => {
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'danger' } | null>(null);
  
  const [formKey, setFormKey] = useState(0);

  const showMsg = (text: string, type: 'success' | 'danger') => setMessage({ text, type });

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleAdd = async (data: ItemRequestDto) => {
    try {
      await itemService.create(data);
      showMsg('Success: Product has been added to the catalog!', 'success');
      
      setFormKey(prev => prev + 1);
    } catch (err) {
      showMsg('Error: Could not add the product. Please try again.', 'danger');
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center">
      <div className="col-md-6 text-center">
        
        {message && (
          <div className={`alert alert-${message.type} shadow-sm mb-4 animate__animated animate__fadeInDown`} role="alert">
            {message.text}
          </div>
        )}

        <ItemForm 
          key={formKey} 
          title="Add New Tool" 
          buttonText="Add Tool" 
          onSubmit={handleAdd} 
        />
        
        <div className="mt-4">
          <Link to="/catalog" className="btn buttonBackForm px-4 btn-sm">
            <i className="bi bi-arrow-left me-2"></i>
            Back to Catalog
          </Link>
        </div>
        
      </div>
    </div>
  );
};

export default AdminAddItemPage;