import { Link } from "react-router-dom";
import './Sidebar.css';
import UserProfile from "../../UserInfos";
import UsuarioService from "../../../services/usuario_services";

const Sidebar = () => {

    const currentUser = UsuarioService.getCurrentUser();

    return (
        <div className="sidebar">
            <UserProfile/>

            <nav className="nav flex-column">
                <Link className="nav-link" aria-current="page" to={'/dashboard'}>Dashboard</Link>
                <Link className="nav-link" to={'/mensagem'}>Mensagem</Link>
                {
                    currentUser.nivelAcesso === 'ADMIN' ?
                        <Link className="nav-link" to={'/usuario'}>Usuário</Link>
                        : <></>
                }
            </nav>
        </div>
    )
}

export default Sidebar