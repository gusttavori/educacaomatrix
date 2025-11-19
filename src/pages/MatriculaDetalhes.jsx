import React from 'react';
import './MatriculaDetalhes.css';
import { FaUserGraduate, FaBook, FaUsers, FaFileAlt, FaCheckCircle, FaTimesCircle, FaDownload, FaChevronLeft } from 'react-icons/fa';

// Dados simulados de uma pré-matrícula completa (como se viessem do formulário do aluno)
const mockMatricula = {
    id: 'PRE12345',
    nomeAluno: 'Rafyc Lisboa Maia Santos',
    status: 'Pendente',
    dataSubmissao: '10/11/2025',
    
    // Dados do Aluno (Etapa 1)
    aluno: {
        nomeCompleto: 'Rafyc Lisboa Maia Santos',
        dataNascimento: '15/03/2010',
        cpf: '456.789.123-00'
    },
    
    // Série e Turno (Etapa 2)
    escola: {
        serieDesejada: '6º Ano do Ensino Fundamental',
        turma: 'Manhã'
    },
    
    // Dados do Responsável (Etapa 3)
    responsavel: {
        nomeCompleto: 'Maria Lúcia Santos',
        cpf: '111.222.333-44',
        email: 'maria.lucia@exemplo.com.br',
        telefone: '(77) 99876-5432',
        endereco: 'Rua das Flores, 100, Centro - Vitória da Conquista'
    },
    
    // Documentos (Etapa 4)
    documentos: [
        { label: 'RG ou Certidão de Nascimento', nomeArquivo: 'Certidao_Rafyc.pdf', url: '#', enviado: true },
        { label: 'Comprovante de Residência', nomeArquivo: 'Comprovante_Luz.jpg', url: '#', enviado: true },
        { label: 'Foto 3x4', nomeArquivo: 'Foto_Rafyc.png', url: '#', enviado: true },
        { label: 'Histórico Escolar', nomeArquivo: 'Historico_2024.pdf', url: '#', enviado: true },
    ]
};


const MatriculaDetalhes = ({ onNavigate, matriculaId = 'PRE12345' }) => {
    // Nesta simulação, sempre carregamos mockMatricula
    const data = mockMatricula; 
    
    // Funções de Ação (Aprovar/Recusar)
    const handleAprovar = () => {
        alert(`Pré-matrícula ${data.id} APROVADA com sucesso!`);
        // Lógica real: Atualizar status no banco de dados e notificar aluno.
        onNavigate('adminDashboard');
    };
    
    const handleRecusar = () => {
        const motivo = prompt("Digite o motivo da recusa:");
        if (motivo) {
            alert(`Pré-matrícula ${data.id} RECUSADA. Motivo: ${motivo}`);
            // Lógica real: Atualizar status no banco de dados, incluir motivo e notificar.
            onNavigate('adminDashboard');
        }
    };
    
    // Componente interno para exibir um bloco de dados
    const DataBlock = ({ title, icon: Icon, children }) => (
        <div className="data-block">
            <h3 className="block-title">
                <Icon className="block-icon" /> {title}
            </h3>
            <div className="block-content">
                {children}
            </div>
        </div>
    );
    
    // Componente interno para exibir um item de documento
    const DocumentItem = ({ doc }) => (
        <div className="document-item">
            <span className="doc-label">{doc.label}</span>
            <div className="doc-action">
                {doc.enviado ? (
                    <>
                        <span className="doc-filename">{doc.nomeArquivo}</span>
                        <a href={doc.url} target="_blank" rel="noopener noreferrer" className="btn-download-doc">
                            <FaDownload /> Ver
                        </a>
                    </>
                ) : (
                    <span className="doc-status-missing">Não Enviado</span>
                )}
            </div>
        </div>
    );

    return (
        <div className="admin-dashboard-container"> 
            {/* O Navbar será renderizado no App.jsx ou no AdminDashboard principal */}
            
            <div className="dashboard-content">
                
                <div className="detail-header-bar">
                    <button onClick={() => onNavigate('adminDashboard')} className="btn-back">
                        <FaChevronLeft /> Voltar para Dashboard
                    </button>
                    <div className="matricula-status-tag status-pendente">
                        {data.status}
                    </div>
                </div>

                <div className="details-card">
                    
                    <h1 className="card-title">Análise de Pré-Matrícula</h1>
                    <p className="card-subtitle">Protocolo: <strong>{data.id}</strong> | Data: {data.dataSubmissao}</p>
                    
                    {/* Seção de Dados do Aluno e Escola */}
                    <div className="data-grid-container">
                        
                        <DataBlock title="Dados do Aluno" icon={FaUserGraduate}>
                            <p>Nome: <strong>{data.aluno.nomeCompleto}</strong></p>
                            <p>Nascimento: {data.aluno.dataNascimento}</p>
                            <p>CPF: {data.aluno.cpf}</p>
                        </DataBlock>
                        
                        <DataBlock title="Série e Turno" icon={FaBook}>
                            <p>Série: <strong>{data.escola.serieDesejada}</strong></p>
                            <p>Turno: {data.escola.turma}</p>
                        </DataBlock>
                        
                        <DataBlock title="Dados do Responsável" icon={FaUsers}>
                            <p>Nome: <strong>{data.responsavel.nomeCompleto}</strong></p>
                            <p>CPF: {data.responsavel.cpf}</p>
                            <p>Email: {data.responsavel.email}</p>
                            <p>Telefone: {data.responsavel.telefone}</p>
                            <p>Endereço: {data.responsavel.endereco}</p>
                        </DataBlock>
                        
                    </div>
                    
                    {/* Seção de Documentos para Análise */}
                    <h2 className="section-header">
                        <FaFileAlt className="header-icon" /> Documentos para Análise
                    </h2>
                    
                    <div className="document-analysis-list">
                        {data.documentos.map((doc, index) => (
                            <DocumentItem key={index} doc={doc} />
                        ))}
                    </div>
                    
                    {/* Botões de Ação */}
                    <div className="action-buttons-footer">
                        <button onClick={handleRecusar} className="btn-admin btn-recusar">
                            <FaTimesCircle /> Recusar Matrícula
                        </button>
                        <button onClick={handleAprovar} className="btn-admin btn-aprovar">
                            <FaCheckCircle /> Aprovar Matrícula
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MatriculaDetalhes;