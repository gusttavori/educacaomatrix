import React, { useState } from 'react';
import './Matricula.css';
// ⬅️ IMPORTAÇÃO DOS ÍCONES VETORIZADOS
import { FaUserGraduate, FaBook, FaUsers, FaFileAlt } from 'react-icons/fa'; 
// Componentes das etapas
import Navbar from '../components/Navbar'; 
import DadosDoAluno from '../components/DadosDoAluno'; 
import SerieETurno from '../components/SerieETurno'; 
import DadosDoResponsavel from '../components/DadosDoResponsavel'; 
import Documentos from '../components/Documentos'; 


// Configuração das etapas do formulário
const stepsConfig = [
  // ⬅️ ÍCONES VETORIZADOS NA COR VERDE
  { id: 1, title: 'Dados do Aluno', icon: FaUserGraduate }, // Ex: Ícone de formatura/aluno
  { id: 2, title: 'Série e Turno', icon: FaBook },        // Ex: Ícone de livro
  { id: 3, title: 'Dados do Responsável', icon: FaUsers },      // Ex: Ícone de grupo/família
  { id: 4, title: 'Documentos', icon: FaFileAlt },       // Ex: Ícone de documento
];

// O componente recebe onNavigate, onLogout e isLoggedIn do App.jsx
const Matricula = ({ onNavigate, onLogout, isLoggedIn }) => { 
  // ESTADO CORRIGIDO: Inicia na Etapa 1 (Dados do Aluno)
  const [currentStep, setCurrentStep] = useState(1); 
  const totalSteps = stepsConfig.length;
  
  // Estado para armazenar os dados de todas as etapas do formulário
  const [formData, setFormData] = useState({});

  const handleNext = () => {
    // ⚠️ LÓGICA DE VALIDAÇÃO: 
    // Em um projeto real, a validação da etapa atual ocorreria aqui.
    
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Lógica de envio final
      console.log("Formulário Completo:", formData);
      console.log("Matrícula Finalizada! Enviando dados...");
      
      // ⬅️ CORREÇÃO: REDIRECIONA PARA A TELA DE COMPROVANTE
      onNavigate('comprovante'); 
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      // Se estiver na primeira etapa (currentStep === 1), volta para a landing
      onNavigate('landing'); 
    }
  };

  // Função que renderiza o componente da etapa atual
  const renderStepComponent = () => {
    switch (currentStep) {
      case 1:
        return <DadosDoAluno formData={formData} setFormData={setFormData} />;
      case 2: 
        return <SerieETurno formData={formData} setFormData={setFormData} />;
      case 3: 
        return <DadosDoResponsavel formData={formData} setFormData={setFormData} />;
      case 4: 
        return <Documentos formData={formData} setFormData={setFormData} />;
      default:
        return <div>Etapa não encontrada.</div>;
    }
  };
  
  // Calcula o progresso (ex: 1/4 = 25%)
  const progressPercentage = (currentStep / totalSteps) * 100;

  // Verifica se o botão "Próximo" deve ser o "Enviar Pré-Matrícula"
  const nextButtonText = currentStep === totalSteps ? 'Enviar Pré-Matrícula' : 'Próximo →';

  return (
    <div className="matricula-page-container">
      {/* USO DO NAVBAR COMPARTILHADO */}
      <Navbar 
        onNavigate={onNavigate} 
        isLoggedIn={isLoggedIn} 
        onLogout={onLogout} 
      /> 
      
      <div className="matricula-card">
        
        {/* Barra de Progresso e Indicadores */}
        <div className="progress-section">
          <div className="progress-header">
            <span>{`Etapa ${currentStep} de ${totalSteps}`}</span>
            <span>{`${Math.round(progressPercentage)}%`}</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Indicadores de Etapas */}
        <div className="steps-indicator">
          {stepsConfig.map((step) => {
            const IconComponent = step.icon; // Pega o componente do ícone
            return (
              <div 
                key={step.id} 
                className={`step-item ${step.id === currentStep ? 'active' : ''} ${step.id < currentStep ? 'completed' : ''}`}
              >
                <div className="step-icon">
                  {/* ⬅️ RENDERIZA O COMPONENTE DO ÍCONE */}
                  <IconComponent /> 
                </div>
                <span className="step-title">{step.title}</span>
              </div>
            );
          })}
        </div>

        {/* Conteúdo Dinâmico da Etapa */}
        <div className="step-content">
          {renderStepComponent()}
        </div>

        {/* Rodapé de Navegação */}
        <div className="form-navigation-footer">
          {/* Botão de Voltar: Sempre visível, volta etapa ou vai para landing */}
          <button onClick={handleBack} className="btn-voltar-etapa">
            ← Voltar
          </button>
          
          <button 
            onClick={handleNext} 
            className="btn-proximo"
          >
            {nextButtonText}
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default Matricula;