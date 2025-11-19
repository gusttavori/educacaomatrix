// src/pages/Cadastro.jsx

import React, { useState } from 'react';
import './Cadastro.css';
// 1. IMPORTAÇÃO CORRETA: O React trata o caminho e fornece a URL pública da imagem.
import MatrixLogo from '../assets/MATRIX.png'; 

// 1. Receba a prop 'onNavigate' aqui
const Cadastro = ({ onNavigate }) => { 
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    telefone: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados do formulário:', formData);
    // Aqui você colocaria a lógica de envio para a API
  };

  return (
    <div className="container">
      <div className="card">
        
        {/* 2. O NOVO BOTÃO DE VOLTAR (Já incluído na versão anterior) */}
        <button 
          onClick={() => onNavigate('login')} 
          className="btn-voltar"
        >
          ← Voltar para Login
        </button>

        <div className="logo-container">
          <img 
            // 3. USO DA VARIÁVEL IMPORTADA NO ATRIBUTO 'src'
            src={MatrixLogo} 
            alt="Logo MatrixEdu" 
            className="logo" 
          />
        </div>

        <form onSubmit={handleSubmit}>
          {/* ... (Resto dos inputs) ... */}
          <div className="input-group">
            <label htmlFor="nome">Nome completo</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
            />
          </div>
          
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              name="senha"
              value={formData.senha}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label htmlFor="telefone">Telefone</label>
            <input
              type="tel"
              id="telefone"
              name="telefone"
              value={formData.telefone}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-cadastrar">
            CADASTRAR
          </button>
        </form>
      </div>
    </div>
  );
};

export default Cadastro;