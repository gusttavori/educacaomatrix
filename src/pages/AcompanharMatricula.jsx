import React, { useState } from 'react';
import './AcompanharMatricula.css';
import Navbar from '../components/Navbar';
import { FaSearch, FaInfoCircle, FaCheckCircle, FaClock, FaEnvelope, FaPhone, FaCalendarAlt, FaUser, FaBook, FaCalendarTimes } from 'react-icons/fa';

// Importa a logo (mantendo o caminho consistente com os outros arquivos)
// Importe a logo do caminho correto se necessário
// import MatrixLogo from '../assets/MATRIX.png'; 


// Dados de Exemplo para a simulação de status
const sampleData = {
  // Protocolo Pendente (Amarelo)
  '2025-7799': {
    protocolo: 'Ref: 2025-7799',
    status: 'Em Análise',
    aluno: 'Guilherme Ricardo',
    serie: '7º ano - Ensino Fundamental',
    turno: 'Tarde (13h às 17h30min)',
    enviadoEm: '14/01/2025',
    timeline: [
      { step: 'Pré-matrícula enviada', date: '14/01/2026', details: 'Sua solicitação foi recebida com sucesso' },
      { step: 'Em análise', date: '15/01/2026', details: 'Nossa equipe está verificando seus documentos' },
      { step: 'Decisão final', date: 'Aguardando análise completa', status: 'pending' },
    ],
    alertType: 'warning'
  },
  // Protocolo Aprovado (Verde)
  '2025-8800': {
    protocolo: 'Ref: 2025-8800',
    status: 'Aprovada',
    aluno: 'Maria Silva',
    serie: '1º ano - Ensino Médio',
    turno: 'Manhã (7h às 12h)',
    enviadoEm: '01/10/2025',
    timeline: [
      { step: 'Pré-matrícula enviada', date: '01/10/2025', details: 'Sua solicitação foi recebida com sucesso' },
      { step: 'Em análise', date: '02/10/2025', details: 'Documentos verificados' },
      { step: 'Matrícula Aprovada', date: '05/10/2025', details: 'Parabéns! Sua vaga está garantida.' },
    ],
    alertType: 'success'
  },
  // Protocolo Recusado (Vermelho - Exemplo)
  '2025-9999': {
    protocolo: 'Ref: 2025-9999',
    status: 'Recusada',
    aluno: 'João Paulo',
    serie: '3º ano - Ensino Médio',
    turno: 'Noite (18h às 22h)',
    enviadoEm: '20/12/2025',
    timeline: [
      { step: 'Pré-matrícula enviada', date: '20/12/2025', details: 'Sua solicitação foi recebida com sucesso' },
      { step: 'Em análise', date: '21/12/2025', details: 'Documentos verificados' },
      { step: 'Recusada', date: '22/12/2025', details: 'Divergência de documentação. Entre em contato.' },
    ],
    alertType: 'danger' // Usaremos 'danger' no CSS para vermelho
  },
};

// Componente para a barra de pesquisa
const SearchBar = ({ protocol, setProtocol, handleSearch }) => (
  <div className="search-box">
    <label htmlFor="protocolo">Número de protocolo</label>
    <div className="input-with-icon">
      <input
        type="text"
        id="protocolo"
        placeholder="Ref: 2025-7799"
        value={protocol}
        onChange={(e) => setProtocol(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }}
      />
      <button onClick={handleSearch} className="btn-search">
        <FaSearch />
      </button>
    </div>
    <p className="search-hint">O número do protocolo foi enviado para seu e-mail após a submissão.</p>
  </div>
);

// Componente para o Box de Alerta (Amarelo, Verde, Vermelho)
const StatusAlertBox = ({ data }) => {
  let icon, message, subMessage, protocolMessage;

  if (data.alertType === 'warning') {
    icon = <FaClock className="icon" />;
    message = 'Sua pré-matrícula está sendo analisada.';
    subMessage = 'Você receberá um e-mail assim que houver uma atualização.';
    protocolMessage = 'Em Análise';
  } else if (data.alertType === 'success') {
    icon = <FaCheckCircle className="icon" />;
    message = 'Sua pré-matrícula foi APROVADA.';
    subMessage = 'Verifique seu e-mail para os próximos passos de efetivação da matrícula.';
    protocolMessage = 'Aprovada';
  } else if (data.alertType === 'danger') {
    icon = <FaCalendarTimes className="icon" />;
    message = 'Sua pré-matrícula foi RECUSADA.';
    subMessage = 'Por favor, entre em contato conosco para verificar o motivo.';
    protocolMessage = 'Recusada';
  } else {
    return null; 
  }

  return (
    <div className={`status-alert-box alert-${data.alertType}`}>
      <div className="alert-content">
        {icon}
        <div className="text-group">
          {/* ⬅️ ESTRUTURA PARA FORÇAR A QUEBRA DE LINHA */}
          <span className="alert-message">{message}</span>
          <span className="alert-submessage">{subMessage}</span>
        </div>
      </div>
      <span className="alert-protocol">{protocolMessage}</span>
    </div>
  );
};

// Componente para a Linha do Tempo (Timeline)
const Timeline = ({ timeline }) => (
  <div className="timeline-box box-green">
    <h3 className="box-title">Linha do Tempo</h3>
    <p className="box-subtitle">Acompanhe o progresso da sua solicitação</p>
    
    <div className="timeline-items">
      {timeline.map((item, index) => (
        <div key={index} className={`timeline-item ${item.status === 'pending' ? 'pending' : 'completed'}`}>
          <div className="timeline-dot">
            {item.status !== 'pending' && <FaCheckCircle className="icon-completed" />}
          </div>
          <div className="timeline-text">
            <span className="timeline-step">{item.step}</span>
            <span className="timeline-details">{item.details}</span>
          </div>
          <span className="timeline-date">{item.date}</span>
        </div>
      ))}
    </div>
  </div>
);

// Componente para a tela principal
const AcompanharMatricula = ({ onNavigate, isLoggedIn, onLogout }) => {
  const [protocol, setProtocol] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    const cleanedProtocol = protocol.replace(/Ref[:\s-]/gi, '').trim();
    if (cleanedProtocol) {
      setIsSearching(true);
      
      // Simula um pequeno delay para a API
      setTimeout(() => {
        const data = sampleData[cleanedProtocol] || null;
        setSearchResult(data);
        setIsSearching(false);
        if (!data) {
           alert(`Protocolo ${cleanedProtocol} não encontrado. Tente 2025-7799, 2025-8800 ou 2025-9999.`);
        }
      }, 1000); 
    }
  };

  return (
    <div className="acompanhar-container">
      <Navbar onNavigate={onNavigate} isLoggedIn={isLoggedIn} onLogout={onLogout} />
      
      <div className="acompanhar-card">
        <h1 className="main-title">Acompanhar pré-matrícula</h1>
        <p className="main-subtitle">Digite o número do protocolo para consultar o status</p>

        {/* 1. Barra de Pesquisa */}
        <SearchBar 
          protocol={protocol} 
          setProtocol={setProtocol} 
          handleSearch={handleSearch} 
        />

        {isSearching && (
          <div className="loading-message">
             Buscando status...
          </div>
        )}

        {/* 2. Conteúdo Dinâmico (Aparece após a pesquisa) */}
        {searchResult && (
          <div className="results-section">
            
            {/* Box de Status (Amarelo, Verde, Vermelho) */}
            <StatusAlertBox data={searchResult} />
            
            {/* Detalhes da Pré-Matrícula (Box Verde) */}
            <div className="details-box box-green">
              <h3 className="box-title">Detalhes da Pré-Matrícula</h3>
              <p className="box-subtitle">Enviada em {searchResult.enviadoEm}</p>
              
              <div className="details-grid">
                <div className="detail-item">
                  <span className="detail-label"><FaUser /> Aluno</span>
                  <span className="detail-value">{searchResult.aluno}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label"><FaBook /> Série</span>
                  <span className="detail-value">{searchResult.serie}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label"><FaClock /> Turno</span>
                  <span className="detail-value">{searchResult.turno}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label"><FaInfoCircle /> Protocolo</span>
                  <span className="detail-value">{searchResult.protocolo || protocol}</span>
                </div>
              </div>
            </div>

            {/* Linha do Tempo */}
            <Timeline timeline={searchResult.timeline} />
          </div>
        )}
      </div>
              <div className="help-box box-blue">
          <h3 className="box-title">Preciso de ajuda?</h3>
          <p className="box-subtitle">
            Se você tiver dúvidas sobre sua pré-matrícula, entre em contato conosco:
          </p>
          <div className="contact-info">
            <span className="contact-item">
              <FaEnvelope className="contact-icon" /> E-mail: secretaria@exemplo.com.br
            </span>
            <span className="contact-item">
              <FaPhone className="contact-icon" /> Telefone: (77) 99182-0676
            </span>
            <span className="contact-item">
              <FaCalendarAlt className="contact-icon" /> Horário de Funcionamento: Segunda a Sexta, das 8h às 17h.
            </span>
          </div>
        </div>
    </div>
  );
};

export default AcompanharMatricula;