import { Link } from "react-router-dom"
import Main from "../../components/Main"

const Home = () => {

    return (
        <div>
            <Main title={"Home"}>
            
                    <div>
                        <h2 className="mb-4">Conteúdo Extenso</h2>
                        {[...Array(50)].map((_, i) => (
                            <p key={i}>Linha de conteúdo #{i + 1}</p>
                        ))}
                    </div>
               
            </Main>
        </div>
    )
}

export default Home