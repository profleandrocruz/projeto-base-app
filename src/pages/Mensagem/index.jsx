import { Link } from "react-router-dom"
import Main from "../../components/Main"
import Table from "../../components/Table";


const Mensagem = () => {

    const colunas = [
        { label: 'ID', campo: 'id' },
        { label: 'Nome', campo: 'nome' },
        { label: 'Serviço', campo: 'servico' },
        { label: 'Horário', campo: 'horario' },
    ];

    const dados = [
        { id: 1, nome: 'Barbearia do João', servico: 'Corte de cabelo', horario: '10:00' },
        { id: 2, nome: 'Barbearia Estilo', servico: 'Barba', horario: '11:30' },
        { id: 3, nome: 'Barbearia Premium', servico: 'Corte + Barba', horario: '14:00' },
    ];


    const getId = (id) => {
        console.log('ID capturado:', id);
        // Aqui você pode fazer algo com o ID, como abrir um modal, navegar, etc.
    };

    return (
        <div>
            <Main title={"Mensagem"}>
                <section className="m-2 p-2 shadow-lg">
                    <div className="d-flex justify-content-around">
                        <Link to={'/mensagem-nova'}
                            className="btn btn-lg btn-primary">
                            <i className="bi bi-person-add me-2"></i>
                            Nova Mensagem
                        </Link>
                        <Link to={'/mensagens-lista'}
                            className="btn btn-lg btn-warning">
                            <i className="bi bi-people me-2"></i>
                            Lista de Mensagens
                        </Link>
                    </div>
                </section>
                <section>

                    <Table
                        titulo={"Lista de Mensagens"}
                        colunas={colunas}
                        dados={dados}
                        getId={getId} />
                </section>
            </Main>
        </div>
    )
}

export default Mensagem