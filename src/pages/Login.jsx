import React, { useState } from 'react';
import './Login.css';
// Importa a logo da mesma forma que no App.jsx
import Logo from '../assets/MATRIX.png'; 

// Recebe a função 'onNavigate' e a nova função 'onLoginSuccess'
const Login = ({ onNavigate, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault(); // Impede o recarregamento da página

    // ==========================================================
    // LÓGICA DE SIMULAÇÃO DE LOGIN
    // Aqui, vamos simular que o login é bem-sucedido se a senha for '123456'
    // ==========================================================
    if (email === 'teste@aluno.com' && password === '123456') {
      setError('');
      // CHAMA A FUNÇÃO DO APP.JSX que define isLoggedIn(true) e navega para 'matricula'
      onLoginSuccess(); 
    } else {
      setError('E-mail ou senha inválidos. Use "teste@aluno.com" e "123456".');
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        <img 
          src={Logo} 
          alt="MatrixEdu Logo" 
          className="login-logo"
          onClick={() => onNavigate('landing')}
          style={{ cursor: 'pointer' }} 
        />

        <form className="login-form" onSubmit={handleSubmit}>
          
          {error && <div className="login-error-message">{error}</div>}

          <div className="input-group">
            <label htmlFor="email">E-mail</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu.email@exemplo.com"
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Senha</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <a href="#" className="forgot-password-link">
            Esqueceu sua senha?
          </a>

          <button type="submit" className="login-button">
            ENTRAR
          </button>
        </form>

        <div className="signup-link">
          Ainda não tem uma conta?{' '}
          <a 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              onNavigate('cadastro'); 
            }}
          > 
            <strong>Cadastre-se</strong>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;