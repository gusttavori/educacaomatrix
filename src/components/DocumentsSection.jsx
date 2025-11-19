// src/components/DocumentsSection.jsx

import React from 'react';
import './DocumentsSection.css';
// Importa o ícone de check e o ícone do botão
import { FaCheckCircle, FaClipboardCheck } from 'react-icons/fa';

const DocumentsSection = () => {
  const documents = [
    "RG ou Certidão de Nascimento do aluno",
    "Comprovante de residência atualizado",
    "Histórico escolar (se aplicável)",
    "CPF do aluno e responsável",
    "Foto 3x4 recente",
    "Declaração de Transferência (se aplicável)"
  ];

  // Divide a lista em duas para as colunas
  const half = Math.ceil(documents.length / 2);
  const col1 = documents.slice(0, half);
  const col2 = documents.slice(half);

  return (
    <section className="documents-section">
      <div className="documents-card">
        <h2 className="documents-title">Documentos necessários</h2>
        <p className="documents-subtitle">
          Tenha em mãos os seguintes documentos digitalizados
        </p>
        
        <div className="documents-list-container">
          {/* Coluna 1 */}
          <ul className="documents-list">
            {col1.map((doc, index) => (
              <li key={index}>
                <FaCheckCircle className="check-icon" /> {doc}
              </li>
            ))}
          </ul>
          {/* Coluna 2 */}
          <ul className="documents-list">
            {col2.map((doc, index) => (
              <li key={index}>
                <FaCheckCircle className="check-icon" /> {doc}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button className="final-cta-button">
        <FaClipboardCheck className="button-icon" /> Fazer pré-matrícula
      </button>
    </section>
  );
};

export default DocumentsSection;