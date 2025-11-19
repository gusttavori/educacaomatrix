import React, { useState } from 'react';
import { FaUpload, FaCheckCircle } from 'react-icons/fa';

// Lista de documentos necessários
const initialDocuments = [
  { id: 'rgCertidao', label: 'RG ou Certidão de Nascimento', status: 'pending', file: null },
  { id: 'comprovanteResidencia', label: 'Comprovante de Residência', status: 'pending', file: null },
  { id: 'foto3x4', label: 'Foto 3x4', status: 'pending', file: null },
  { id: 'historicoEscolar', label: 'Histórico Escolar (se aplicável)', status: 'pending', file: null },
];

const Documentos = ({ formData, setFormData }) => {
  const [documents, setDocuments] = useState(initialDocuments);

  // Função que simula o upload e atualiza o estado do documento
  const handleFileUpload = (e, docId) => {
    const file = e.target.files[0];
    if (!file) return;

    // Simulação: Apenas mostra o nome do arquivo, não faz o upload real
    const newDocuments = documents.map(doc => {
      if (doc.id === docId) {
        return { 
          ...doc, 
          status: 'uploaded', 
          // Limita o nome do arquivo para melhor visualização
          file: file.name.length > 20 ? file.name.substring(0, 17) + '...' : file.name
        };
      }
      return doc;
    });

    setDocuments(newDocuments);
    
    // Atualiza o formData principal com os nomes dos arquivos
    setFormData(prev => ({
      ...prev,
      [docId]: file.name
    }));
  };
  
  // Componente interno para exibir o status e o botão
  const UploadItem = ({ doc }) => {
    return (
      <div className="upload-item">
        <div className="upload-info">
          <label className="upload-label">{doc.label}</label>
          <span className="upload-details">PDF ou imagem até 5MB</span>
        </div>
        
        {/* Container do botão de upload */}
        <div className="upload-action">
          
          {doc.status === 'uploaded' ? (
            <div className="upload-success">
              <FaCheckCircle className="icon-success" />
              <span>{doc.file}</span>
            </div>
          ) : (
            <>
              {/* Campo de arquivo real, estilizado como botão */}
              <input
                type="file"
                id={doc.id}
                className="input-file-hidden"
                accept=".pdf, image/*"
                onChange={(e) => handleFileUpload(e, doc.id)}
              />
              <label htmlFor={doc.id} className="btn-upload">
                <FaUpload className="icon-upload" /> Upload
              </label>
            </>
          )}
          
        </div>
      </div>
    );
  };


  return (
    <div className="step-form-content">
      
      {/* Cabeçalho da Seção */}
      <h2 className="step-title-main">Documentos</h2>
      <p className="step-subtitle">Faça upload dos documentos necessários</p>
      
      {/* Lista de Documentos */}
      <div className="document-list-container">
        {documents.map((doc) => (
          <UploadItem key={doc.id} doc={doc} />
        ))}
      </div>
      
    </div>
  );
};

export default Documentos;