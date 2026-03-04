import React from 'react';

interface Props {
  data: any;
  errors: any;
  onChange: (field: string, value: string) => void;
}

const CardForm: React.FC<Props> = ({ data, errors, onChange }) => (
  <div className="animate__animated animate__fadeIn">
    <div className="mb-3">
      <label className="small fw-bold text-uppercase opacity-75">Card Number</label>
      <input 
        type="text" 
        className={`form-control form-input-custom ${errors.number ? 'is-invalid' : ''}`}
        placeholder="0000 0000 0000 0000"
        value={data.number}
        onChange={e => onChange('number', e.target.value)}
      />
      {errors.number && <div className="invalid-feedback">{errors.number}</div>}
    </div>
    <div className="row">
      <div className="col-6 mb-3">
        <label className="small fw-bold text-uppercase opacity-75">Expiry</label>
        <input 
          type="text" 
          className={`form-control form-input-custom ${errors.expiry ? 'is-invalid' : ''}`} 
          placeholder="MM/YY"
          value={data.expiry}
          onChange={e => onChange('expiry', e.target.value)}
        />
      </div>
      <div className="col-6 mb-3">
        <label className="small fw-bold text-uppercase opacity-75">CVC</label>
        <input 
          type="text" 
          className={`form-control form-input-custom ${errors.cvc ? 'is-invalid' : ''}`} 
          placeholder="123"
          value={data.cvc}
          onChange={e => onChange('cvc', e.target.value)}
        />
      </div>
    </div>
  </div>
);

export default CardForm;