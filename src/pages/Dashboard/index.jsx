import { Link } from "react-router-dom"
import Main from "../../components/Main"


const Dashboard = () => {

    return (
        <div>
            <Main title={"Dashboard"}>
                <Link to={'/'} className="btn btn-info">Voltar</Link>
            </Main>
        </div>
    )
}

export default Dashboard