import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useAuth } from '../context/AuthContext';
import bgLogin from '../assets/bg_login.jpg';
import brasaoImg from '../assets/brasao_pmpa_new.png';

const Login = () => {
  const [cpf, setCpf] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useRef(null);

  const handleCPFChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 11);
    setCpf(raw);
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!cpf || !password) {
      setError('Informe o CPF e a senha.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      await login(cpf, password);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.message || 'CPF ou senha inválidos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <Toast ref={toast} />
      
      {/* Background Image & Overlay */}
      <div
        className="login-bg"
        style={{ backgroundImage: `url(${bgLogin})` }}
      />
      <div className="login-overlay" />

      {/* Login Card Centered */}
      <div className="login-card">
        <div className="login-logo-container">
          <img src={brasaoImg} alt="Brasão PMPA" className="login-logo" />
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          
          <div className="login-input-group">
            <InputText
              id="cpf"
              value={cpf}
              onChange={handleCPFChange}
              placeholder="CPF"
              maxLength={11}
              autoComplete="username"
            />
          </div>
          
          <div className="login-input-group">
            <Password
              id="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="Senha"
              feedback={false}
              toggleMask
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="flex align-items-center justify-content-center w-full p-2 border-round-sm" 
                 style={{ backgroundColor: 'rgba(254, 242, 242, 0.9)', border: '1px solid #fecaca', color: '#991b1b', fontSize: '0.85rem', width: '100%' }}>
              <i className="pi pi-exclamation-circle mr-2" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="login-btn"
          >
            {loading ? <i className="pi pi-spin pi-spinner" style={{ fontSize: '1.2rem' }}></i> : 'Entrar'}
          </button>

          <div className="login-forgot-pass">
            <a href="#!">Esqueci minha senha</a>
          </div>

          <div className="login-footer">
            <div className="login-gestor">Gestor</div>
            <div className="login-pmpa">P M P A</div>
            <div className="login-version">Versão 1.3.83</div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;