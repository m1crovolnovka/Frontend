import React, { useState, useEffect } from 'react';
import type { ItemRequestDto } from '../../api/itemService';
import './ItemForm.css';

interface Props {
  initialData?: ItemRequestDto;
  title: string;
  buttonText: string;
  onSubmit: (data: ItemRequestDto) => void;
}

const ItemForm: React.FC<Props> = ({ initialData, title, buttonText, onSubmit }) => {
  const [name, setName] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [price, setPrice] = useState(''); 
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setPhotoUrl(initialData.photoUrl);
      setPrice(initialData.price.toString());
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const numericPrice = parseFloat(price);

    if (!name || !photoUrl || !price) return setError('All fields are required');
    if (isNaN(numericPrice) || numericPrice < 0) return setError('Please enter a valid positive price');
    
    setError('');
    onSubmit({
      name,
      photoUrl,
      price: numericPrice 
    });
  };

  const handlePriceChange = (value: string) => {
    if (/^\d*\.?\d*$/.test(value)) {
      setPrice(value);
    }
  };

  return (
    <div className="card item-form-container border-0 shadow-lg p-4 rounded-4 text-white">
      <h3 className="fw-bold mb-4 text-center">{title}</h3>
        {error && <div className="alert alert-danger py-2 small">{error}</div>}

       <form onSubmit={handleSubmit}>
        <div className="mb-3 text-start">
          <label className="form-label small">Tool Name</label>
          <input 
            type="text" 
            className="form-control bg-light border-0 " 
            placeholder="Enter tool name"
            value={name} 
            onChange={e => setName(e.target.value)} 
          />
        </div>

        <div className="mb-3 text-start">
          <label className="form-label small">Price ($)</label>
          <input 
            type="text" 
            inputMode="decimal"
            className="form-control bg-light border-0" 
            placeholder="e.g. 49.99"
            value={price} 
            onChange={e => handlePriceChange(e.target.value)} 
          />
        </div>

        <div className="mb-4 text-start">
          <label className="form-label small">Image URL</label>
          <input 
            type="text" 
            className="form-control bg-light border-0" 
            placeholder="https://..."
            value={photoUrl} 
            onChange={e => setPhotoUrl(e.target.value)} 
          />
        </div>

        {photoUrl && (
          <div className="mb-4 text-center">
          <p className="small text-white mb-2">Image Preview</p>
          <div className="p-2 bg-white rounded-3 d-inline-block shadow-sm">
              <img 
                  src={photoUrl} 
                  alt="Preview" 
                  style={{ maxHeight: '180px', maxWidth: '100%' }} 
                  onError={(e) => (e.currentTarget.style.display = 'none')}
              />
          </div>
        </div>
        )}

        <button type="submit" className="btn buttonForm w-100 fw-bold py-2 mt-2">
          {buttonText}
        </button>
      </form>
    </div>
  );
};

export default ItemForm;