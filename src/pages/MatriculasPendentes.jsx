import React from 'react';
import './AdminDashboard.css'; // Reutilizando os estilos do dashboard
import { FaSignOutAlt, FaTachometerAlt, FaUsers, FaBook, FaSearch, FaChevronLeft, FaEdit } from 'react-icons/fa';

// Importa a logo (mantendo o caminho consistente com os outros arquivos)
import MatrixLogo from '../assets/MATRIX.png'; 

// Dados de Exemplo (filtrados apenas para pendentes)
const pendingApplications = [
  { 
    name: 'Rafyc Lisboa Maia Santos', 
    protocol: 'PRE12345', 
    class: '2º Ano - Manhã', 
    date: '10/11/2025' 
  },
  { 
    name: 'Bruno Silva Lima', 
    protocol: 'PRE11213', 
    class: '3º Ano - Tarde', 
    date: '05/11/2025' 
  },
  { 
    name: 'Carolina Mendes Prado', 
    protocol: 'PRE40001', 
    class: '1º Ano - Integral', 
    date: '11/11/2025' 
  },
  { 
    name: 'Pedro Henrique Souza', 
    protocol: 'PRE40002', 
    class: '6º Ano - Manhã', 
    date: '12/11/2025' 
  },
  // Adicione mais dados simulados se necessário
];

// Componente para o item da lista
const ApplicationListItem = ({ name, protocol, studentClass, date, onSelect }) => {
  return (
    <div className="application-list-item">
      <div className="item-details">
        <span className="item-name">{name}</span>
        <span className="item-protocol">{protocol} · {studentClass}</span>
      </div>
      <div className="item-actions">
        <span className="item-date">{date}</span>
        <button className="btn-analisar" onClick={() => onSelect(protocol)}>
          <FaEdit /> Analisar
        </button>
      </div>
    </div>
  );
};

const MatriculasPendentes = ({ onNavigate, onLogout }) => {
  
  const [searchTerm, setSearchTerm] = React.useState('');
  
  // Função para navegar para a tela de análise individual
  const handleAnalyze = (protocol) => {
    // Nesta simulação, apenas navegamos para a tela de Detalhes
    console.log(`Analisando protocolo: ${protocol}`);
    onNavigate('matriculaDetalhes'); 
  };
  
  const filteredApplications = pendingApplications.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.protocol.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="admin-dashboard-container">
      
      {/* Navbar de Administração (Mesma estrutura, mas com Matrículas ativo) */}
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <a href="#" onClick={() => onNavigate('adminDashboard')} className="nav-link">
            <FaTachometerAlt /> Dashboard
          </a>
          <a href="#" onClick={() => onNavigate('matriculasPendentes')} className="nav-link active">
            <FaBook /> Matrículas
          </a>
          <a href="#" onClick={() => alert('Navegar para Perfis')} className="nav-link">
            <FaUsers /> Perfil de colaboradores
          </a>
        </div>
        
        <div className="admin-navbar-center">
          <img src={MatrixLogo} alt="Logo" className="admin-logo" />
        </div>
        
        <div className="admin-navbar-right">
          <button onClick={onLogout} className="btn-sair">
            <FaSignOutAlt /> Sair
          </button>
        </div>
      </nav>

      {/* Conteúdo Principal: Lista de Pendentes */}
      <div className="dashboard-content">
        
        <div className="list-header-bar">
             <button onClick={() => onNavigate('adminDashboard')} className="btn-back-admin">
                <FaChevronLeft /> Voltar para Dashboard
            </button>
        </div>
        
        <div className="recent-applications-panel">
          <h1 className="panel-title-main">
            <FaBook /> Matrículas Pendentes ({filteredApplications.length})
          </h1>
          
          {/* Barra de Pesquisa Rápida */}
          <div className="list-search-bar">
            <FaSearch className="search-icon" />
            <input 
                type="text" 
                placeholder="Buscar por nome ou protocolo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="applications-list-container">
            {filteredApplications.length > 0 ? (
                filteredApplications.map((app, index) => (
                    <ApplicationListItem 
                        key={index}
                        name={app.name}
                        protocol={app.protocol}
                        studentClass={app.class}
                        date={app.date}
                        onSelect={handleAnalyze} 
                    />
                ))
            ) : (
                <div className="no-results">Nenhuma pré-matrícula pendente encontrada.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatriculasPendentes;