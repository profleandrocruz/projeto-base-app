import http from '../commons/http-common';
const API_URL = "auth/";

const login = async (email, senha) => {
    const response = await http.mainInstance
        .post(API_URL + "login", {
            email,
            senha,
        });
    if (response.data) {
        localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
};

const _login = async (email) => {
    const user = {
        id: 1,
        nome: "Fulano da Silva",
        email: email,
        nivelAcesso: "ADMIN"
    };
    localStorage.setItem("user", JSON.stringify(user));
    return user;
}

const logout = () => {
    localStorage.removeItem("user");
};

const AuthService = {
    _login,
    login,
    logout,
}

export default AuthService;
