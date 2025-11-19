// src/components/DadosDoAluno.jsx

import React from 'react';

const DadosDoAluno = ({ formData, setFormData }) => {
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  return (
    <div className="step-form-content">
      
      {/* Cabeçalho da Seção */}
      <h2 className="step-title-main">Dados do Aluno</h2>
      <p className="step-subtitle">Informações pessoais do aluno</p>
      
      {/* Campos do Formulário */}
      <div className="form-row">
        <label htmlFor="nomeCompleto">Nome completo do aluno*</label>
        <input
          type="text"
          id="nomeCompleto"
          name="nomeCompleto"
          value={formData.nomeCompleto || ''}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row form-row-split">
        <div className="input-split-half">
          <label htmlFor="dataNascimento">Data de nascimento*</label>
          <input
            type="date"
            id="dataNascimento"
            name="dataNascimento"
            value={formData.dataNascimento || ''}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-split-half">
          <label htmlFor="cpf">CPF*</label>
          <input
            type="text"
            id="cpf"
            name="cpf"
            value={formData.cpf || ''}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      
    </div>
  );
};

export default DadosDoAluno;