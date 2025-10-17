import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../../assets/images/system.png';

const RecuperarSenha = () => {
    const [email, setEmail] = useState('');
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');
    const [loading, setLoading] = useState(false);

    const validarEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro('');
        setSucesso('');
        setLoading(true);

        if (!email) {
            setErro('O campo de e-mail é obrigatório.');
            setLoading(false);
            return;
        }

        if (!validarEmail(email)) {
            setErro('Digite um e-mail válido.');
            setLoading(false);
            return;
        }

        try {
            await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulação de envio
            setSucesso('Instruções de recuperação foram enviadas para seu e-mail.');
            setEmail('');
        } catch (error) {
            setErro('Ocorreu um erro ao enviar o e-mail. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="d-flex justify-content-center align-items-center vh-100 bg-light" role="main">
            <section
                className="bg-white p-4 rounded shadow"
                style={{ maxWidth: '400px', width: '100%' }}
                aria-labelledby="recuperar-senha-titulo"
            >
                <h1 id="recuperar-senha-titulo" className="text-center mb-4 fs-4">
                    Recuperar Senha
                </h1>
                <img
                    className="mb-5 mx-auto d-block"
                    src={logo}
                    alt="Logo do sistema"
                    style={{ maxWidth: '150px' }}
                />
                <form onSubmit={handleSubmit} aria-describedby="form-instrucoes">
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label fw-bold">
                            E-mail
                        </label>
                        <input
                            type="email"
                            className={`form-control ${erro ? 'is-invalid' : ''}`}
                            id="email"
                            name="email"
                            placeholder="exemplo@dominio.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                            required
                            aria-required="true"
                            aria-invalid={!!erro}
                            aria-describedby={erro ? 'email-error' : undefined}
                        />
                        {erro && (
                            <div id="email-error" className="invalid-feedback">
                                {erro}
                            </div>
                        )}
                    </div>
                    <div className="d-grid mb-3">
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                            aria-busy={loading}
                        >
                            {loading ? 'Enviando...' : 'Enviar instruções'}
                        </button>
                    </div>
                    {sucesso && (
                        <div className="alert alert-success text-center" role="alert">
                            {sucesso}
                        </div>
                    )}
                    <div className="d-flex justify-content-between align-items-center">
                        <Link to="/login" className="btn btn-primary" aria-label="Voltar para a página de login">
                            Voltar para o login
                        </Link>

                        <Link to="/alterar-senha-token" className="btn btn-warning" aria-label="Cadastrar Nova Senha">
                            Cadastrar Nova Senha
                        </Link>
                    </div>
                </form>
            </section>
        </main>
    );
};

export default RecuperarSenha;