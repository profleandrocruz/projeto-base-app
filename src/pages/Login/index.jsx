import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../../assets/images/system.png';
import AuthService from '../../services/auth_service';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData(formData => ({ ...formData, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    AuthService._login(formData.email).then((res) => {
      if (res) {
        console.log(localStorage.getItem('user' ));
        navigate('/home');
      } 
    });
  };

  return (
    <main className="d-flex justify-content-center align-items-center vh-100 bg-light" role="main">
      <section
        className="login-box bg-white p-4 rounded shadow"
        style={{ maxWidth: '400px', width: '100%' }}
        aria-labelledby="login-title"
      >
        <h1 id="login-title" className="text-center mb-4 fs-4">
          Acesso ao Sistema
        </h1>

        <img
          className="mb-5 mx-auto d-block"
          src={logo}
          alt="Logo do sistema"
          style={{ maxWidth: '150px' }}
        />

        <form onSubmit={handleSubmit} aria-describedby="login-instrucoes">
          <div className="mb-4">
            <label htmlFor="email" className="form-label fw-bold">
              E-mail
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              onChange={handleChange}
              placeholder="Digite seu e-mail"
              required
              aria-required="true"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="senha" className="form-label fw-bold">
              Senha
            </label>
            <input
              type="password"
              className="form-control"
              id="senha"
              name="senha"
              placeholder="Digite sua senha"
              required
              aria-required="true"
            />
          </div>

          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-primary" aria-label="Entrar no sistema">
              Entrar
            </button>
          </div>

          <div className="text-center mb-3">
            <Link to="/recuperar-senha" aria-label="Ir para a página de recuperação de senha">
              Esqueceu a senha?
            </Link>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Login;