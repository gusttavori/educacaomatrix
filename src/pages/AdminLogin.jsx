import React, { useState } from 'react';
import './Login.css'; // <-- REUTILIZANDO o CSS do login normal
import MatrixLogo from '../assets/MATRIX.png';
import { FaChevronLeft } from 'react-icons/fa'; // Ícone de "voltar"

// O componente agora recebe a função de sucesso para navegar para o Dashboard
const AdminLogin = ({ onNavigate, onAdminLoginSuccess }) => {
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');

  // Código de acesso fixo para simulação
  const ADMIN_CODE = 'ADMIN123'; 

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // ==========================================================
    // LÓGICA DE SIMULAÇÃO DE LOGIN ADMIN
    // ==========================================================
    if (accessCode === ADMIN_CODE) {
        // Sucesso: Chama a função do App.jsx para navegar para o Dashboard
        onAdminLoginSuccess(); 
    } else {
        // Falha: Exibe mensagem de erro
        setError(`Código de acesso inválido. Use "${ADMIN_CODE}" para simular.`);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        
        {/* Logo que redireciona ao início */}
        <img 
          src={MatrixLogo} 
          alt="MatrixEdu Logo" 
          className="login-logo"
          onClick={() => onNavigate('landing')} 
          style={{ cursor: 'pointer' }} 
        />

        <form className="login-form" onSubmit={handleSubmit}>
          
          {/* Mensagem de Erro (reutiliza o estilo do login normal) */}
          {error && <div className="login-error-message">{error}</div>}
          
          <div className="input-group">
            <label htmlFor="accessCode">Código de Acesso</label>
            {/* Usamos 'password' para mascarar o código */}
            <input 
              type="password" 
              id="accessCode" 
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Acessar
          </button>
        </form>

        {/* Link de "Voltar" */}
        <div className="admin-back-link">
          <a href="#" onClick={(e) => {
            e.preventDefault();
            onNavigate('landing');
          }}> 
            <FaChevronLeft style={{ marginRight: '5px', fontSize: '0.8em' }} />
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;