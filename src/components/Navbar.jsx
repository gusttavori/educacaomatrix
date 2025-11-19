import React, { useState } from 'react';
// Ícones necessários
import { FaHome, FaUserGraduate, FaSignInAlt, FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import './Navbar.css'; 

// 1. IMPORTAÇÃO DA LOGO
import MatrixLogo from '../assets/MATRIX.png'; 

// 1. Recebe 'onLogout' para sair do sistema
const Navbar = ({ onNavigate, isLoggedIn, onLogout }) => { 
  // Estado para controlar se o menu mobile está aberto
  const [menuOpen, setMenuOpen] = useState(false);

  // Função para abrir/fechar o menu
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  // Função para lidar com cliques nos links de navegação
  const handleNavigate = (page) => {
    onNavigate(page);
    setMenuOpen(false); // Fecha o menu ao navegar
  };

  const handleLinkClick = (e, page) => {
    e.preventDefault(); // Impede o link de pular a página
    handleNavigate(page);
  };
  
  // Função de lógica de Pré-Matrícula (reutilizada)
  const handlePreMatriculaClick = (e) => {
    e.preventDefault();
    if (isLoggedIn) {
      handleNavigate('matricula'); 
    } else {
      handleNavigate('login');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <a href="#" onClick={() => handleNavigate('landing')} className="nav-item">
          <FaHome className="nav-icon" /> Início
        </a>
        <a 
          href="#pre-matricula" 
          onClick={handlePreMatriculaClick} 
          className="nav-item"
        > 
          <FaUserGraduate className="nav-icon" /> Pré-Matrícula
        </a>
      </div>
      
      {/* ⬅️ A LOGO AGORA É RENDERIZADA NO CENTRO */}
      <div className="navbar-center">
        {/* Renderiza a logo sempre no centro do Navbar */}
        <img src={MatrixLogo} alt="Logo MatrixEdu" className="center-logo" /> 
      </div>

      <div className="navbar-right">
        {/* ⬅️ BLOC DE OPÇÕES NA DIREITA */}
        {!isLoggedIn ? (
          <>
            {/* Opções visíveis SE NÃO ESTIVER LOGADO (Login e Admin) */}
            <a 
              href="#" 
              onClick={(e) => handleLinkClick(e, 'login')} 
              className="nav-item login-link"
            >
              <FaSignInAlt className="nav-icon" /> Login
            </a>
            <a 
              href="#" 
              onClick={(e) => handleLinkClick(e, 'admin')} 
              className="nav-item admin-button"
            >
              Área Administrativa
            </a>
          </>
        ) : (
          <>
            {/* Opções visíveis SE ESTIVER LOGADO (Botão Sair) */}
            <button 
              onClick={onLogout} 
              className="nav-item admin-button btn-sair" // Adicionada classe btn-sair para CSS
              style={{ padding: '8px 15px', border: 'none' }}
            >
              <FaSignOutAlt className="nav-icon" /> Sair
            </button>
          </>
        )}
      </div>

      {/* 3. MENU MOBILE */}
      <div className="mobile-menu-icon" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {menuOpen && (
        <div className="mobile-menu-dropdown">
          <a 
            href="#pre-matricula" 
            className="mobile-menu-item" 
            onClick={handlePreMatriculaClick}
          >
            <FaUserGraduate className="nav-icon" /> Pré-Matrícula
          </a>
          
          {!isLoggedIn ? (
            <>
              <a 
                href="#" 
                onClick={(e) => handleLinkClick(e, 'login')} 
                className="mobile-menu-item"
              >
                <FaSignInAlt className="nav-icon" /> Login
              </a>
              <a 
                href="#" 
                onClick={(e) => handleLinkClick(e, 'admin')} 
                className="mobile-menu-item admin-button"
              >
                Área Administrativa
              </a>
            </>
          ) : (
             <>
              <a 
                href="#" 
                onClick={onLogout} 
                className="mobile-menu-item admin-button"
              >
                <FaSignOutAlt className="nav-icon" /> Sair
              </a>
             </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;