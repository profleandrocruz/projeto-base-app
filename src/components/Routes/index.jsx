import { Route, Routes } from "react-router-dom"
import App from "../../pages/App/App"
import Home from "../../pages/Home"
import Login from "../../pages/Login"
import RecuperarSenha from "../../pages/UsuarioPages/RecuperarSenha"
import AlterarSenha from "../../pages/UsuarioPages/AlterarSenha"
import AlterarSenhaToken from "../../pages/UsuarioPages/AlterarSenhaToken"
import Usuario from "../../pages/UsuarioPages/Usuario"
import UsuarioPerfil from "../../pages/UsuarioPages/UsuarioPerfil"
import Dashboard from "../../pages/Dashboard"
import Mensagem from "../../pages/Mensagem"

const AppRoutes = () => {
    return (
        <div>
            <Routes>
                <Route path='/' element={<App />} />
                <Route path='/home' element={<Home />} />
                <Route path='/login' element={<Login />} />
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/mensagem' element={<Mensagem />} />
                <Route path='/usuario' element={<Usuario />} />
                <Route path='/usuario-perfil/:id' element={<UsuarioPerfil />} />
                <Route path='/recuperar-senha' element={<RecuperarSenha />} />
                <Route path='/alterar-senha' element={<AlterarSenha />} />
                <Route path='/alterar-senha-token' element={<AlterarSenhaToken />} />
            </Routes>
        </div>
    )
}

export default AppRoutes