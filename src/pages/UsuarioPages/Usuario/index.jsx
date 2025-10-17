import { Link } from "react-router-dom"
import Main from "../../../components/Main"


const Usuario = () => {

    return (
        <div>
            <Main title={"Usuário"}>
                <section className="m-2 p-2 shadow-lg">
                    <div className="d-flex justify-content-around">
                        <Link to={'/usuario-novo'}
                            className="btn btn-lg btn-primary">
                            <i className="bi bi-person-add me-2"></i>
                            Novo Usuário
                        </Link>
                        <Link to={'/usuarios-lista'}
                            className="btn btn-lg btn-warning">
                            <i className="bi bi-people me-2"></i>
                            Lista de Usuários
                        </Link>
                    </div>
                </section>
            </Main>
        </div>
    )
}

export default Usuario