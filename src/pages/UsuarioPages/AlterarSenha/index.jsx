import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../../assets/images/system.png';

const AlterarSenha = () => {
    const [email, setEmail] = useState('');
    const [senhaAtual, setSenhaAtual] = useState('');
    const [novaSenha, setNovaSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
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

        if (!email || !senhaAtual || !novaSenha || !confirmarSenha) {
            setErro('Todos os campos são obrigatórios.');
            setLoading(false);
            return;
        }

        if (!validarEmail(email)) {
            setErro('Digite um e-mail válido.');
            setLoading(false);
            return;
        }

        if (novaSenha.length < 6) {
            setErro('A nova senha deve ter pelo menos 6 caracteres.');
            setLoading(false);
            return;
        }

        if (novaSenha !== confirmarSenha) {
            setErro('As senhas não coincidem.');
            setLoading(false);
            return;
        }

        try {
            await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulação
            setSucesso('Senha alterada com sucesso!');
            setEmail('');
            setSenhaAtual('');
            setNovaSenha('');
            setConfirmarSenha('');
        } catch (error) {
            setErro('Erro ao alterar a senha. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const toggleMostrarSenha = () => {
        setMostrarSenha((prev) => !prev);
    };

    return (
        <main className="d-flex justify-content-center align-items-center vh-100 bg-light" role="main">
            <section
                className="bg-white p-4 rounded shadow"
                style={{ maxWidth: '400px', width: '100%' }}
                aria-labelledby="alterar-senha-titulo"
            >
                <h1 id="alterar-senha-titulo" className="text-center mb-3 fs-4">
                    Alterar Senha
                </h1>
                <img
                    className="mb-4 mx-auto d-block"
                    src={logo}
                    alt="Logo do sistema"
                    style={{ maxWidth: '150px' }}
                />
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label fw-bold">E-mail</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            readOnly
                            aria-required="true"
                            aria-describedby="email-ajuda"
                        />
                        <div id="email-ajuda" className="form-text fst-italic">
                            Informe o e-mail associado à sua conta.
                        </div>
                    </div>

                    <div className="mb-3">
                        <label htmlFor="senhaAtual" className="form-label fw-bold">Senha Atual</label>
                        <input
                            type={mostrarSenha ? 'text' : 'password'}
                            className="form-control"
                            id="senhaAtual"
                            name="senhaAtual"
                            value={senhaAtual}
                            onChange={(e) => setSenhaAtual(e.target.value)}
                            required
                            aria-required="true"
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="novaSenha" className="form-label fw-bold">Nova Senha</label>
                        <input
                            type={mostrarSenha ? 'text' : 'password'}
                            className="form-control"
                            id="novaSenha"
                            name="novaSenha"
                            value={novaSenha}
                            onChange={(e) => setNovaSenha(e.target.value)}
                            required
                            aria-required="true"
                            aria-describedby="senha-ajuda"
                        />
                        <div id="senha-ajuda" className="form-text fst-italic">
                            A senha deve ter pelo menos 6 caracteres.
                        </div>
                    </div>

                    <div className="mb-2">
                        <label htmlFor="confirmarSenha" className="form-label fw-bold">Confirmar Nova Senha</label>
                        <input
                            type={mostrarSenha ? 'text' : 'password'}
                            className="form-control"
                            id="confirmarSenha"
                            name="confirmarSenha"
                            value={confirmarSenha}
                            onChange={(e) => setConfirmarSenha(e.target.value)}
                            required
                            aria-required="true"
                        />
                    </div>

                    <div className="form-check mb-3">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            id="mostrarSenha"
                            checked={mostrarSenha}
                            onChange={toggleMostrarSenha}
                            aria-label="Mostrar ou ocultar senha"
                        />
                        <label className="form-check-label" htmlFor="mostrarSenha">
                            Mostrar senhas
                        </label>
                    </div>

                    {erro && <div className="alert alert-danger" role="alert">{erro}</div>}
                    {sucesso && <div className="alert alert-success" role="alert">{sucesso}</div>}

                    <div className="d-grid mb-3">
                        <button type="submit" className="btn btn-primary" disabled={loading} aria-busy={loading}>
                            {loading ? 'Alterando...' : 'Alterar Senha'}
                        </button>
                    </div>

                    <div className="text-center">
                        <Link to="/home" aria-label="Voltar para a página inicial">Voltar</Link>
                    </div>
                </form>
            </section>
        </main>
    );
};

export default AlterarSenha;