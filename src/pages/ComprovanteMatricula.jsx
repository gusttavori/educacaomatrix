import React from 'react';
import './ComprovanteMatricula.css';
import Navbar from '../components/Navbar';
import { FaCheckCircle, FaFileDownload, FaExternalLinkAlt, FaHome, FaInfoCircle } from 'react-icons/fa';

// Dados de simulação (normalmente viriam do estado global ou de uma API)
const mockData = {
    protocolo: 'MAT-2025-2933',
    nomeAluno: 'Maria Aparecida Silva',
    dataNascimento: '15/05/2020',
    cpfAluno: '123.456.789-00',
    serie: '1ª Série',
    turno: 'Manhã',
    nomeResponsavel: 'João da Silva',
    cpfResponsavel: '987.654.321-00',
    emailResponsavel: 'joao@email.com',
    telefoneResponsavel: '(77) 99999-9999',
    documentos: [
        { label: 'RG ou Certidão de Nascimento do aluno', status: true },
        { label: 'Comprovante de residência atualizado', status: true },
        { label: 'Histórico escolar (se aplicável)', status: false }, // Simulação de opcional não enviado
        { label: 'CPF do aluno e responsável', status: true },
    ]
};

const ComprovanteMatricula = ({ onNavigate, isLoggedIn, onLogout }) => {
    
    const handleDownload = () => {
        // Simulação de download
        alert(`Iniciando download do comprovante: ${mockData.protocolo}.pdf`);
        // Lógica real: Gerar PDF/Imagem com base nos dados e disparar o download.
    };

    return (
        <div className="comprovante-container">
            <Navbar onNavigate={onNavigate} isLoggedIn={isLoggedIn} onLogout={onLogout} />

            <div className="comprovante-card">
                
                {/* 1. Status Principal e Ícone */}
                <div className="status-header">
                    <FaCheckCircle className="status-icon" />
                    <h1 className="status-title">Pré-matrícula enviada com sucesso!</h1>
                    <p className="status-subtitle">Sua solicitação foi recebida e está sendo analisada pela nossa equipe.</p>
                </div>

                {/* 2. Box de Protocolo (Verde Claro) */}
                <div className="protocol-box">
                    <span className="protocol-label">Número do protocolo</span>
                    <span className="protocol-number">{mockData.protocolo}</span>
                    <p className="protocol-hint">Guarde este número para acompanhar sua pré-matrícula</p>
                </div>

                {/* 3. Resumo da Pré-Matrícula */}
                <div className="resumo-section">
                    <h2 className="resumo-title">Resumo da pré-matrícula</h2>
                    <p className="resumo-subtitle">Confira os dados enviados</p>

                    {/* DADOS DO ALUNO */}
                    <h3 className="data-group-title">Dados do Aluno</h3>
                    <div className="data-group">
                        <span>Nome: <strong>{mockData.nomeAluno}</strong></span>
                        <span>Data de nascimento: <strong>{mockData.dataNascimento}</strong></span>
                        <span>CPF: <strong>{mockData.cpfAluno}</strong></span>
                    </div>

                    {/* SÉRIE E TURNO */}
                    <h3 className="data-group-title">Série e Turno</h3>
                    <div className="data-group">
                        <span>Série: <strong>{mockData.serie}</strong></span>
                        <span>Turno: <strong>{mockData.turno}</strong></span>
                    </div>

                    {/* DADOS DO RESPONSÁVEL */}
                    <h3 className="data-group-title">Dados do Responsável</h3>
                    <div className="data-group">
                        <span>Nome: <strong>{mockData.nomeResponsavel}</strong></span>
                        <span>CPF: <strong>{mockData.cpfResponsavel}</strong></span>
                        <span>Email: <strong>{mockData.emailResponsavel}</strong></span>
                        <span>Telefone: <strong>{mockData.telefoneResponsavel}</strong></span>
                    </div>

                    {/* DOCUMENTOS ENVIADOS */}
                    <h3 className="data-group-title">Documentos Enviados</h3>
                    <div className="documentos-list">
                        {mockData.documentos.map((doc, index) => (
                            <div key={index} className="document-item">
                                <FaCheckCircle className={`doc-status-icon ${doc.status ? 'status-ok' : 'status-optional'}`} />
                                <span>{doc.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 4. Próximos Passos (Box Azul Claro) */}
                <div className="proximos-passos-box">
                    <h3 className="box-title"><FaInfoCircle /> Próximos passos</h3>
                    <ul className="passos-list">
                        <li>Nossa equipe analisará seus documentos em até 48 horas.</li>
                        <li>Enviaremos um e-mail com o resultado da análise.</li>
                        <li>Se aprovado, você poderá realizar a matrícula presencialmente.</li>
                    </ul>
                </div>

                {/* 5. Rodapé de Ações */}
                <div className="action-footer">
                    <button onClick={handleDownload} className="btn-action btn-download">
                        <FaFileDownload /> Baixar comprovante
                    </button>
                    <button 
                        onClick={() => onNavigate('acompanhar')} 
                        className="btn-action btn-acompanhar"
                    >
                        <FaExternalLinkAlt /> Acompanhar status
                    </button>
                    <button 
                        onClick={() => onNavigate('landing')} 
                        className="btn-action btn-inicio"
                    >
                        <FaHome /> Voltar ao Início
                    </button>
                </div>
                
            </div>
        </div>
    );
};

export default ComprovanteMatricula;