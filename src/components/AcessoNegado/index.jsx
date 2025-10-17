import Header from "../Header"
import logo from '../../assets/images/denied.png'
import './AcessoNegado.css';
import { Link } from "react-router-dom";

const AcessoNegado = () => {

    return (
        <div className="container">
            <div className="p-3 w-100">
                <Header
                    goto={'/'}
                    title={'Acesso Negado!'}
                    logo={logo}
                />

                <div className="access-denied-container">
                    <h1>403 - Acesso Negado</h1>
                    <p>Você não tem permissão para acessar esta página.</p>
                    <Link to={'/home'}> Voltar </Link>
                </div>
            </div>
        </div >
    )
}

export default AcessoNegado