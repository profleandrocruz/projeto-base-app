import { Link } from "react-router-dom";
import './Header.css';

const Header = ({goto, title, logo}) => {

    return (
        <header className="
            d-flex justify-content-between align-items-center 
            px-3 border-bottom shadow rounded mb-2" >
            <Link to={goto} className="btn btn-sm btn-info fw-bold shadow">Voltar</Link>
            <div>
                <span className="fw-bold h2">{title}</span>
            </div>
            <div>
                <img src={logo} alt="logo"  />
            </div>
        </header>
    )
}

export default Header