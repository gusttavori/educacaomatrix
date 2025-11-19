import React from 'react';
import { FaClipboardCheck, FaClock } from 'react-icons/fa'; // Ícones
import './HeroSection.css'; // Estilos para a HeroSection

// 1. Recebe as props de navegação e status de login
const HeroSection = ({ onNavigate, isLoggedIn }) => { 
  
  // Função que implementa a lógica de pré-matrícula (mantém a lógica de login)
  const handlePreMatriculaClick = () => {
    if (isLoggedIn) {
      // Se logado, vai diretamente para a Matrícula
      onNavigate('matricula');
    } else {
      // Se NÃO logado, vai para o Login para se autenticar
      onNavigate('login');
    }
  };

  // Função para redirecionar diretamente para o acompanhamento
  const handleAcompanharClick = () => {
    // ⬅️ Redireciona diretamente para a rota 'acompanhar'
    onNavigate('acompanhar'); 
  };

  return (
    <div className="hero-section">
      <h1 className="hero-title">Faça a Pré-Matrícula Online</h1>
      <p className="hero-description">
        Cadastre seus filhos em poucos minutos e acompanhe<br /> todo o processo de matrícula.
      </p>
      <div className="hero-buttons">
        {/* Botão Primário: Mantém a lógica de autenticação */}
        <button 
          className="hero-button primary"
          onClick={handlePreMatriculaClick}
        >
          <FaClipboardCheck className="button-icon" /> Fazer pré-matrícula
        </button>
        
        {/* Botão Secundário: Redireciona diretamente para 'acompanhar' */}
        <button 
          className="hero-button secondary"
          onClick={handleAcompanharClick} 
        >
          <FaClock className="button-icon" /> Acompanhar Matrícula
        </button>
      </div>
    </div>
  );
};

export default HeroSection;