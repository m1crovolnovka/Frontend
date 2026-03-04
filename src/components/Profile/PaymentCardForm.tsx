import React, { useState } from 'react';

interface PaymentCardFormProps {
  initialData?: any;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  title: string;
}

const PaymentCardForm: React.FC<PaymentCardFormProps> = ({ initialData, onSubmit, onCancel, title }) => {
  const [form, setForm] = useState({
    number: initialData?.number || '',
    holder: initialData?.holder || '',
    expirationDate: initialData?.expirationDate || ''
  });

  const [errors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    return digits.replace(/(.{4})/g, '$1 ').trim().substring(0, 19);
  };

  const handleInputChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation(); 
    
    setLoading(true);
    try {
      const cleanData = { 
        ...form, 
        number: form.number.replace(/\s/g, '') 
      };
      await onSubmit(cleanData);
    } catch (err) {
      console.error("Submit error", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card border-0 rounded-4 p-4 shadow-lg w-100" 
         style={{ backgroundColor: '#ffffff', color: '#0a192f' }}
         onClick={(e) => e.stopPropagation()}>
      
      <h3 className="fw-bold mb-4 text-center">{title}</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3 text-start">
          <label className="fw-bold small mb-1">Card Number</label>
          <input 
            type="text"
            className={`form-control ${errors.number ? 'is-invalid' : ''}`}
            placeholder="0000 0000 0000 0000"
            value={formatCardNumber(form.number)} 
            onChange={(e) => handleInputChange('number', e.target.value)}
          />
        </div>

        <div className="mb-3 text-start">
          <label className="fw-bold small mb-1">Holder Name</label>
          <input 
            type="text"
            className="form-control"
            placeholder="IVAN IVANOV"
            value={form.holder}
            onChange={(e) => handleInputChange('holder', e.target.value.toUpperCase())}
          />
        </div>

        <div className="mb-4 text-start">
          <label className="fw-bold small mb-1">Expiration Date</label>
          <input 
            type="date"
            className="form-control"
            value={form.expirationDate}
            onChange={(e) => handleInputChange('expirationDate', e.target.value)}
          />
        </div>

        <div className="d-flex gap-2">
          <button type="button" className="btn btn-outline-secondary w-50 fw-bold" onClick={onCancel}>
            Отмена
          </button>
          <button type="submit" className="btn btn-dark w-50 fw-bold" disabled={loading} style={{ backgroundColor: '#0a192f' }}>
            {loading ? '...' : 'Сохранить'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentCardForm;