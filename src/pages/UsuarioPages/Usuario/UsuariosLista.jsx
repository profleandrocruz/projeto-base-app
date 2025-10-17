import { useNavigate } from "react-router-dom"
import Header from "../../components/Header/Header"
import Sidebar from '../../components/Menu/Sidebar'
import logo from '../../../assets/images/home.png'
import UsuarioService from "../../../services/UsuarioService"
import { useEffect, useRef, useState } from "react"

const UsuariosLista = () => {
    const _dbRecords = useRef(true);
    const navigate = useNavigate();
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        if (_dbRecords.current) {
            UsuarioService.findAll().then(
                (response) => {
                    const usuarios = response.data;
                    setUsuarios(usuarios);
                }
            ).catch((error) => {
                console.log(error);
            })
        }
        return () => {
            _dbRecords.current = false;
        }
    }, []);

    const editar = (id) => {
        navigate(`/usuario-editar/` + id)
    }

    return (
        <div>
            <Main>
                <section className="m-2 p-2 shadow-lg">
                    <div className="table-wrapper">
                        <table className="table table-striped table-hover">
                            <thead>
                                <tr>
                                    <th scope="col">ID</th>
                                    <th scope="col">Nome</th>
                                    <th scope="col">Email</th>
                                    <th scope="col">Acesso</th>
                                    <th scope="col">Cadastro</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Abrir</th>
                                </tr>
                            </thead>
                            <tbody>
                                {usuarios?.map((usuario) => (
                                    <tr className="" key={usuario.id}>
                                        <td>{usuario.id}</td>
                                        <td>{usuario.nome}</td>
                                        <td>{usuario.email}</td>
                                        <td>{usuario.nivelAcesso}</td>
                                        <td>{usuario.dataCadastro}</td>
                                        <td>{usuario.statusUsuario}</td>
                                        <td>
                                            <button onClick={() => editar(usuario.id)}
                                                className="btn btn-sm btn-warning rounded">
                                                <i className="bi bi-envelope-open"> Abrir</i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </Main>
        </div>
    )
}

export default UsuariosLista