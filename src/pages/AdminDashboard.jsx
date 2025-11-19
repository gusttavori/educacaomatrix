import React from 'react';
import './AdminDashboard.css';
import { FaSignOutAlt, FaTachometerAlt, FaUsers, FaBook, FaFileAlt, FaClock, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

// Importa a logo (mantendo o caminho consistente com os outros arquivos)
import MatrixLogo from '../assets/MATRIX.png'; 

// Dados de Exemplo para as métricas
const metricsData = [
  { 
    title: 'Total de Pré-Matrículas', 
    value: 156, 
    icon: FaFileAlt, 
    color: '#333' 
  },
  { 
    title: 'Matrículas Aprovadas', 
    value: 98, 
    icon: FaCheckCircle, 
    color: '#7DB634' 
  },
  { 
    title: 'Matrículas Pendentes', 
    value: 45, 
    icon: FaClock, 
    color: '#ffc107' 
  },
  { 
    title: 'Matrículas Recusadas', 
    value: 13, 
    icon: FaTimesCircle, 
    color: '#dc3545' 
  },
];

// Dados de Exemplo para a lista
const recentApplications = [
  { 
    name: 'Rafyc Lisboa Maia Santos', 
    protocol: 'PRE12345', 
    class: '2º Ano', 
    status: 'Pendente', 
    date: '10/11/2025' 
  },
  { 
    name: 'Gustavo Ricardo Moreira Silva', 
    protocol: 'PRE67890', 
    class: '2º Ano', 
    status: 'Recusado', 
    date: '06/11/2025' 
  },
  { 
    name: 'Bruno Silva Lima', 
    protocol: 'PRE11213', 
    class: '2º Ano', 
    status: 'Pendente', 
    date: '05/11/2025' 
  },
  { 
    name: 'Ryan Filipe Sousa Mottas Santana', 
    protocol: 'PRE141516', 
    class: '2º Ano', 
    status: 'Aprovado', 
    date: '03/11/2025' 
  },
];

// Componente para o card de métrica
const MetricsCard = ({ title, value, icon: Icon, color }) => (
  <div className="metric-card">
    <div className="metric-header">
      <span className="metric-value" style={{ color: color }}>{value}</span>
      <Icon className="metric-icon" style={{ color: color }} />
    </div>
    <span className="metric-title">{title}</span>
  </div>
);

// Componente para o item da lista
const ApplicationItem = ({ name, protocol, class: studentClass, status, date, onSelect }) => {
  const statusClass = status.toLowerCase();
  return (
    <div className="application-item" onClick={() => onSelect(protocol)}>
      <div className="app-info">
        <div className="app-name-status">
          <span className="app-name">{name}</span>
          <span className={`app-status status-${statusClass}`}>{status}</span>
        </div>
        <span className="app-details">Protocolo: {protocol} · {studentClass}</span>
      </div>
      <span className="app-date">{date}</span>
    </div>
  );
};

const AdminDashboard = ({ onNavigate, onLogout }) => {
  
  // Função que simula o clique em um item da lista e navega para a tela de Detalhes
  const handleViewDetails = (protocol) => {
    // Nesta simulação, apenas navegamos para a tela de Detalhes
    console.log(`Abrindo detalhes da matrícula: ${protocol}`);
    onNavigate('matriculaDetalhes'); // Nova rota para os detalhes
  };
  
  // Função para navegar para a lista de pendentes (rota principal do Matrículas)
  const handleNavigateMatriculas = () => {
    onNavigate('matriculasPendentes');
  };
  
  return (
    <div className="admin-dashboard-container">
      
      {/* Navbar de Administração */}
      <nav className="admin-navbar">
        <div className="admin-navbar-left">
          <a href="#" onClick={() => onNavigate('adminDashboard')} className="nav-link active">
            <FaTachometerAlt /> Dashboard
          </a>
          {/* ⬅️ CORREÇÃO: Link Matrículas agora navega para a lista de pendentes */}
          <a href="#" onClick={handleNavigateMatriculas} className="nav-link">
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

      {/* Conteúdo Principal do Dashboard */}
      <div className="dashboard-content">

        {/* 1. Cards de Métricas */}
        <div className="metrics-grid">
          {metricsData.map((data, index) => (
            <MetricsCard 
              key={index} 
              title={data.title} 
              value={data.value} 
              icon={data.icon} 
              color={data.color}
            />
          ))}
        </div>

        {/* 2. Pré-Matrículas Recentes */}
        <div className="recent-applications-panel">
          <h3 className="panel-title"><FaFileAlt /> Pré-Matrículas Recentes</h3>
          
          <div className="applications-list">
            {recentApplications.map((app, index) => (
              <ApplicationItem 
                key={index}
                name={app.name}
                protocol={app.protocol}
                class={app.class}
                status={app.status}
                date={app.date}
                // Adiciona a função para navegar ao clicar no item (indo para Detalhes)
                onSelect={handleViewDetails} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;