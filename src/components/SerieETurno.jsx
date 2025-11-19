import React from 'react';

const SerieETurno = ({ formData, setFormData }) => {
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  // Opções de Séries para demonstração
  const series = [
    { value: '', label: 'Selecione a Série' },
    { value: '1EF', label: '1º Ano do Ensino Fundamental' },
    { value: '6EF', label: '6º Ano do Ensino Fundamental' },
    { value: '1EM', label: '1ª Série do Ensino Médio' },
    { value: '3EM', label: '3ª Série do Ensino Médio' },
  ];
  
  // Opções de Turmas (Turno) para demonstração
  const turmas = [
    { value: '', label: 'Selecione o Turno' },
    { value: 'manha', label: 'Manhã' },
    { value: 'tarde', label: 'Tarde' },
    { value: 'integral', label: 'Integral' },
  ];

  return (
    <div className="step-form-content">
      
      {/* Cabeçalho da Seção */}
      <h2 className="step-title-main">Série e Turno</h2>
      <p className="step-subtitle">Escolha a série e turno desejados</p>
      
      {/* Campos de Seleção (Dropdowns) */}
      <div className="form-row">
        <label htmlFor="serieDesejada">Série desejada*</label>
        <select
          id="serieDesejada"
          name="serieDesejada"
          value={formData.serieDesejada || ''}
          onChange={handleChange}
          required
        >
          {series.map((option) => (
            <option key={option.value} value={option.value} disabled={option.value === ''}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <label htmlFor="turma">Turma*</label>
        <select
          id="turma"
          name="turma"
          value={formData.turma || ''}
          onChange={handleChange}
          required
        >
          {turmas.map((option) => (
            <option key={option.value} value={option.value} disabled={option.value === ''}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      
    </div>
  );
};

export default SerieETurno;