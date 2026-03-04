import React, { useState, useEffect } from 'react';
import { authService, type RegistrationRequest } from '../../api/authService';
import { tokenService } from '../../api/tokenService';
import './AuthForm.css';
import { useNavigate } from 'react-router-dom';
import { userService } from '../../api/userService';

const AuthForm: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'danger' } | null>(null);
  const navigate = useNavigate();

  const [loginMail, setLoginMail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [regData, setRegData] = useState({
    login: '', password: '', name: '', surname: '', birthDate: '', email: ''
  });

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const showMsg = (text: string, type: 'success' | 'danger') => setMessage({ text, type });

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const handleSignIn = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!loginMail || !loginPass) return showMsg('Заполните все поля', 'danger');

  try {
    const response = await authService.login(loginMail, loginPass);
    
    tokenService.saveTokens(response.accessToken, response.refreshToken);

    const userData = tokenService.getUserData();
    if (!userData || !userData.user_id) throw new Error("Token error");

    const userProfile = await userService.getProfile(userData.user_id);

    if (userProfile.active === false ) {
      tokenService.removeTokens(); 
      showMsg('Ваш аккаунт заблокирован администратором', 'danger');
      return; 
    }

    navigate('/', { replace: true });
  } catch (err: any) {
    tokenService.removeTokens();
    console.error("Auth error:", err);
    const errorMsg = err.response?.status === 403 
      ? 'Доступ запрещен или аккаунт заблокирован' 
      : 'Ошибка входа: проверьте данные';
    showMsg(errorMsg, 'danger');
  }
};
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (Object.values(regData).some(val => !val)) return showMsg('Все поля обязательны', 'danger');
    if (!validateEmail(regData.email)) return showMsg('Некорректный Email', 'danger');
    if (regData.password.length < 6) return showMsg('Пароль должен быть не менее 6 символов', 'danger');
    
    const selectedDate = new Date(regData.birthDate);
    if (selectedDate >= new Date()) return showMsg('Дата рождения должна быть в прошлом', 'danger');

    const request: RegistrationRequest = {
      credentials: { login: regData.login, password: regData.password },
      profile: { 
        name: regData.name, 
        surname: regData.surname, 
        birthDate: regData.birthDate, 
        email: regData.email 
      }
    };

    try {
      await authService.register(request);
      showMsg('Регистрация успешна! Теперь войдите', 'success');
      setIsSignUp(false); 
    } catch (err) {
      showMsg('Ошибка регистрации: возможно, логин занят', 'danger');
    }
  };

  return (
    <div className="position-relative">
      {message && (
        <div className={`alert alert-${message.type} position-absolute top-0 start-50 translate-middle-x mt-3 w-75 shadow-lg`} 
             style={{ zIndex: 1000, borderRadius: '10px' }}>
          {message.text}
        </div>
      )}

      <div className={`auth-wrapper ${isSignUp ? 'right-panel-active' : ''}`} style={{ minHeight: '600px' }}>
        <div className="form-container sign-up-container">
          <form onSubmit={handleSignUp} className="bg-white p-4 d-flex flex-column h-100 align-items-center justify-content-center">
            <h2 className="fw-bold mb-3 text-primary">Create account</h2>
            <div className="row g-2 w-100">
              <div className="col-6"><input type="text" className="form-control form-control-sm border-0 bg-light" placeholder="Name" onChange={e => setRegData({...regData, name: e.target.value})} /></div>
              <div className="col-6"><input type="text" className="form-control form-control-sm border-0 bg-light" placeholder="Surname" onChange={e => setRegData({...regData, surname: e.target.value})} /></div>
            </div>
            <input type="text" className="form-control form-control-sm border-0 bg-light mt-2" placeholder="Login" onChange={e => setRegData({...regData, login: e.target.value})} />
            <input type="email" className="form-control form-control-sm border-0 bg-light mt-2" placeholder="Email" onChange={e => setRegData({...regData, email: e.target.value})} />
            <input type="date" className="form-control form-control-sm border-0 bg-light mt-2" title="BirthDate" onChange={e => setRegData({...regData, birthDate: e.target.value})} />
            <input type="password" className="form-control form-control-sm border-0 bg-light mt-2 mb-3" placeholder="Password" onChange={e => setRegData({...regData, password: e.target.value})} />
            <button className="btn btn-primary rounded-pill w-100 fw-bold">SIGN UP</button>
          </form>
        </div>

        <div className="form-container sign-in-container">
          <form onSubmit={handleSignIn} className="bg-white p-5 d-flex flex-column align-items-center h-100 justify-content-center">
            <h2 className="fw-bold mb-4 text-primary">Sign In</h2>
            <input type="text" className="form-control border-0 bg-light mb-2" placeholder="Login" value={loginMail} onChange={e => setLoginMail(e.target.value)} />
            <input type="password" className="form-control border-0 bg-light mb-4" placeholder="Password" value={loginPass} onChange={e => setLoginPass(e.target.value)} />
            <button className="btn btn-primary rounded-pill px-5 fw-bold shadow-sm">SIGN IN</button>
          </form>
        </div>

        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left d-flex flex-column align-items-center justify-content-center text-center px-4">
              <h2 className="fw-bold text-white mb-3">Already have an account?</h2>
              <p className="text-white-50 mb-4">Sign in with login & password</p>
              <button className="btn btn-outline-light rounded-pill px-5 fw-bold" onClick={() => setIsSignUp(false)}>SIGN IN</button>
            </div>
            <div className="overlay-panel overlay-right d-flex flex-column align-items-center justify-content-center text-center px-4">
              <h2 className="fw-bold text-white mb-3">Don't have an account?</h2>
              <p className="text-white-50 mb-4">Sign up now and enjoy our site</p>
              <button className="btn btn-outline-light rounded-pill px-5 fw-bold" onClick={() => setIsSignUp(true)}>SIGN UP</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;