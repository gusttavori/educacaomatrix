// src/components/StepsSection.jsx

import React from 'react';
import './StepsSection.css';
import { FaClipboardList, FaFileUpload, FaHourglassHalf, FaCheckCircle } from 'react-icons/fa';

const StepsSection = () => {
  return (
    <section className="steps-section">
      <h2 className="steps-title">Quais são as etapas do processo?</h2>
      <div className="steps-container">
        
        {/* Card 1 */}
        <div className="step-card">
          <div className="step-icon-wrapper icon-1">
            <FaClipboardList className="step-icon" />
          </div>
          <span className="step-label">Etapa 1</span>
          <h3 className="step-card-title">Preencha o formulário</h3>
          <p className="step-description">Complete os dados do aluno e responsável</p>
        </div>
        
        {/* Card 2 */}
        <div className="step-card">
          <div className="step-icon-wrapper icon-2">
            <FaFileUpload className="step-icon" />
          </div>
          <span className="step-label">Etapa 2</span>
          <h3 className="step-card-title">Envie os documentos</h3>
          <p className="step-description">Faça upload dos documentos necessários</p>
        </div>

        {/* Card 3 */}
        <div className="step-card">
          <div className="step-icon-wrapper icon-3">
            <FaHourglassHalf className="step-icon" />
          </div>
          <span className="step-label">Etapa 3</span>
          <h3 className="step-card-title">Aguarde a análise</h3>
          <p className="step-description">Nossa equipe analisará sua solicitação</p>
        </div>

        {/* Card 4 */}
        <div className="step-card">
          <div className="step-icon-wrapper icon-4">
            <FaCheckCircle className="step-icon" />
          </div>
          <span className="step-label">Etapa 4</span>
          <h3 className="step-card-title">Receba a confirmação</h3>
          <p className="step-description">Acompanhe o status da sua matrícula</p>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;