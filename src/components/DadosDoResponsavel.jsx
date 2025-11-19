import React from 'react';

const DadosDoResponsavel = ({ formData, setFormData }) => {
  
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
      <h2 className="step-title-main">Dados do Responsável</h2>
      <p className="step-subtitle">Informações do responsável legal</p>
      
      {/* 1. Nome Completo */}
      <div className="form-row">
        <label htmlFor="nomeResponsavel">Nome completo do responsável*</label>
        <input
          type="text"
          id="nomeResponsavel"
          name="nomeResponsavel"
          value={formData.nomeResponsavel || ''}
          onChange={handleChange}
          required
        />
      </div>

      {/* 2. CPF do Responsável */}
      <div className="form-row">
        <label htmlFor="cpfResponsavel">CPF do responsável*</label>
        <input
          type="text"
          id="cpfResponsavel"
          name="cpfResponsavel"
          value={formData.cpfResponsavel || ''}
          onChange={handleChange}
          maxLength={11} // Geralmente 11 dígitos para CPF (sem pontuação)
          placeholder="000.000.000-00"
          required
        />
      </div>

      {/* 3 & 4. Email e Telefone (Metade da linha) */}
      <div className="form-row form-row-split">
        <div className="input-split-half">
          <label htmlFor="emailResponsavel">Email*</label>
          <input
            type="email"
            id="emailResponsavel"
            name="emailResponsavel"
            value={formData.emailResponsavel || ''}
            onChange={handleChange}
            required
          />
        </div>
        <div className="input-split-half">
          <label htmlFor="telefoneResponsavel">Telefone*</label>
          <input
            type="tel"
            id="telefoneResponsavel"
            name="telefoneResponsavel"
            value={formData.telefoneResponsavel || ''}
            onChange={handleChange}
            placeholder="(00) 00000-0000"
            required
          />
        </div>
      </div>
      
      {/* 5. Endereço Completo */}
      <div className="form-row">
        <label htmlFor="enderecoResponsavel">Endereço*</label>
        <input
          type="text"
          id="enderecoResponsavel"
          name="enderecoResponsavel"
          value={formData.enderecoResponsavel || ''}
          onChange={handleChange}
          placeholder="Rua, número, complemento e bairro"
          required
        />
      </div>
      
    </div>
  );
};

export default DadosDoResponsavel;