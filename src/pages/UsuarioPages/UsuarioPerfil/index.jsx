import { Link } from "react-router-dom"
import Main from "../../../components/Main"
import { useEffect, useState } from "react";
import UsuarioService from "../../../services/usuario_services";
import logo from '../../../assets/images/blz_perfil.png';

const UsuarioPerfil = () => {
    const currentUser = UsuarioService.getCurrentUser();
    const [perfil, setPerfil] = useState({
        foto: '',
        nome: '',
        email: '',
        nivelAcesso: ''
    });

    // Carrega dados salvos no localStorage ao iniciar
    useEffect(() => {
        const dadosSalvos = localStorage.getItem('user');
        if (dadosSalvos) {
            setPerfil(JSON.parse(dadosSalvos));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPerfil(prev => ({ ...prev, [name]: value }));
    };

    const handleFotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPerfil(prev => ({ ...prev, foto: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('user', JSON.stringify(perfil));
        alert('Perfil salvo com sucesso!');
    };

    return (
        <div>
            <Main title={"Dados do Usuário"}>
                <main className="d-flex justify-content-center align-items-center bg-light" role="main">
                    <section
                        className="login-box bg-white p-2 rounded shadow"
                        style={{ maxWidth: '400px', width: '100%' }}
                        aria-labelledby="login-title"
                    >
                        <div className="my-3">
                            <h2>Perfil do Usuário</h2>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Foto de Perfil</label>
                                <input type="file" className="form-control" onChange={handleFotoChange} />
                                {perfil.foto && (
                                    <img src={perfil.foto ? perfil.foto : logo} alt="Foto de perfil" className="mt-3" style={{ width: '150px', borderRadius: '8px' }} />
                                )}
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Nome</label>
                                <input type="text" className="form-control" name="nome" value={perfil.nome} onChange={handleChange} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">E-mail</label>
                                <input type="email" className="form-control" name="email" value={perfil.email} onChange={handleChange} required />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Nível de Acesso</label>
                                <select className="form-select" name="nivelAcesso" value={perfil.nivelAcesso} onChange={handleChange} required>
                                    <option value="">Selecione</option>
                                    <option value="ADMIN">Admin</option>
                                    <option value="USER">Usuário</option>
                                    <option value="GUEST">Convidado</option>
                                </select>
                            </div>

                            <button type="submit" className="btn btn-primary">Salvar Perfil</button>
                        </form>

                    </section>
                </main>

            </Main>
        </div>
    )
}

export default UsuarioPerfil