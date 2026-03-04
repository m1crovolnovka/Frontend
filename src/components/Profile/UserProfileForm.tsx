import React, { useState, useEffect } from 'react';

interface UserProfileFormProps {
  initialData?: any;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  title: string;
}

const UserProfileForm: React.FC<UserProfileFormProps> = ({ initialData, onSubmit, onCancel, title }) => {
  const [form, setForm] = useState({
    userId: '', 
    name: '',
    surname: '',
    birthDate: '',
    email: ''
  });

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({
        userId: initialData.id || initialData.userId || '', 
        name: initialData.name || '',
        surname: initialData.surname || '',
        birthDate: initialData.birthDate || '',
        email: initialData.email || ''
      });
    }
  }, [initialData]);

  const validate = () => {
    const errs: any = {};
    if (!form.name.trim()) errs.name = "Имя обязательно";
    if (!form.surname.trim()) errs.surname = "Фамилия обязательна";
    if (!form.email.includes('@')) errs.email = "Неверный формат email";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await onSubmit(form);
    } catch (err) {
      console.error("Update failed", err);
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
        <input type="hidden" value={form.userId} />

        <div className="row">
          <div className="col-md-6 mb-3 text-start">
            <label className="small fw-bold text-uppercase">First Name</label>
            <input 
              type="text" 
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
            />
          </div>
          <div className="col-md-6 mb-3 text-start">
            <label className="small fw-bold text-uppercase">Last Name</label>
            <input 
              type="text" 
              className={`form-control ${errors.surname ? 'is-invalid' : ''}`}
              value={form.surname}
              onChange={e => setForm({...form, surname: e.target.value})}
            />
          </div>
        </div>

        <div className="mb-3 text-start">
          <label className="small fw-bold text-uppercase">Email</label>
          <input 
            type="email" 
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            value={form.email}
            onChange={e => setForm({...form, email: e.target.value})}
          />
        </div>

        <div className="mb-4 text-start">
          <label className="small fw-bold text-uppercase">Birth Date</label>
          <input 
            type="date" 
            className="form-control"
            value={form.birthDate}
            onChange={e => setForm({...form, birthDate: e.target.value})}
          />
        </div>

        <div className="d-flex gap-3">
          <button type="button" className="btn btn-outline-dark w-50 fw-bold" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn-dark w-50 fw-bold shadow-sm" disabled={loading} style={{ backgroundColor: '#0a192f' }}>
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfileForm;