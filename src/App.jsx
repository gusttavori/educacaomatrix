import React, { useState } from 'react';
import './App.css';

// Componentes da Landing Page
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StepsSection from './components/StepsSection';
import DocumentsSection from './components/DocumentsSection';

// Páginas de Navegação
import Login from './pages/Login';
import Cadastro from './pages/Cadastro'; 
import AdminLogin from './pages/AdminLogin'; 
import Matricula from './pages/Matricula'; 
import AdminDashboard from './pages/AdminDashboard';
import AcompanharMatricula from './pages/AcompanharMatricula'; 
import ComprovanteMatricula from './pages/ComprovanteMatricula'; 
import MatriculaDetalhes from './pages/MatriculaDetalhes'; 
// ⬅️ IMPORTAÇÃO DA NOVA TELA DE LISTAGEM DE PENDENTES
import MatriculasPendentes from './pages/MatriculasPendentes'; 
// Importe a Logo para uso na Landing Page
import Logo from './assets/MATRIX.png'; 

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  // Estado para simular se um usuário está logado (usado pelo Navbar)
  const [isLoggedIn, setIsLoggedIn] = useState(false); 

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0); 
  };
  
  // Função que será chamada após um login de Aluno bem-sucedido.
  const handleLoginSuccess = () => {
      setIsLoggedIn(true);
      navigate('matricula'); 
  };
  
  // Função para simular o Logout (usado tanto pelo Aluno quanto pelo Admin)
  const handleLogout = () => {
      setIsLoggedIn(false);
      navigate('landing'); 
  };


  return (
    <div className="app-container">
      
      {/* ========================================================= */}
      {/* 1. TELA LANDING PAGE (Página Inicial) */}
      {/* ========================================================= */}
      {currentPage === 'landing' && (
        <>
          <Navbar onNavigate={navigate} isLoggedIn={isLoggedIn} onLogout={handleLogout} /> 
          <main className="main-content">
            <HeroSection onNavigate={navigate} isLoggedIn={isLoggedIn} />
            <StepsSection />
            <DocumentsSection />
          </main>
        </>
      )}

      {/* ----------------- PÁGINAS DE ACESSO PÚBLICO/ALUNO ----------------- */}
      {currentPage === 'login' && (
        <Login onNavigate={navigate} onLoginSuccess={handleLoginSuccess} />
      )}

      {currentPage === 'cadastro' && (
        <Cadastro onNavigate={navigate} />
      )}
      
      {currentPage === 'matricula' && (
        <Matricula onNavigate={navigate} onLogout={handleLogout} isLoggedIn={isLoggedIn} /> 
      )}
      
      {currentPage === 'comprovante' && (
        <ComprovanteMatricula onNavigate={navigate} onLogout={handleLogout} isLoggedIn={isLoggedIn} /> 
      )}
      
      {currentPage === 'acompanhar' && (
        <AcompanharMatricula onNavigate={navigate} onLogout={handleLogout} isLoggedIn={isLoggedIn} /> 
      )}

      {/* ----------------- PÁGINAS DE ADMINISTRAÇÃO ----------------- */}
      {currentPage === 'admin' && (
        <AdminLogin 
          onNavigate={navigate} 
          onAdminLoginSuccess={() => navigate('adminDashboard')} 
        />
      )}
      
      {currentPage === 'adminDashboard' && (
        <AdminDashboard onNavigate={navigate} onLogout={handleLogout} /> 
      )}
      
      {/* Rota para a tela de Detalhes (Análise Individual) */}
      {currentPage === 'matriculaDetalhes' && (
        <MatriculaDetalhes onNavigate={navigate} onLogout={handleLogout} /> 
      )}
      
      {/* ⬅️ ROTA DA LISTA DE PENDENTES */}
      {currentPage === 'matriculasPendentes' && (
        <MatriculasPendentes onNavigate={navigate} onLogout={handleLogout} /> 
      )}
      
    </div>
  );
}

export default App;