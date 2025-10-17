import { Link } from "react-router-dom"
import Sidebar from "../Menu/SideBar";
import AcessoNegado from "../AcessoNegado";
import Header from "../Header";
import logo from '../../assets/images/system.png'
import MyContainer from "../MyContainer";
import UsuarioService from "../../services/usuario_services";

const Main = ({ children, title }) => {

    const currentUser = UsuarioService.getCurrentUser();

    if (!currentUser) {
        return (
            <div>
                <AcessoNegado />
            </div>
        )
    }
    return (
        <div className="d-flex" >
            <Sidebar />
            <div className="p-3 w-100" style={{ height: '100vh', overflow: 'hidden' }}>
                <Header
                    goto={'/home'}
                    title={title}
                    logo={logo}
                />
                <MyContainer>
                    {children}
                </MyContainer>
            </div>
        </div>
    )
}

export default Main