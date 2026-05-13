import { useState } from 'react';
import '../../App.css';
import logo from '../../logo.png';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const[user, setUser] = useState('');
    const[password, setPassword] = useState('');

    function enviaDados() {
        alert('Login Realizado com Sucesso!')
    }
    return (
        <div>
            <span>Login</span>
            <button onClick={() => navigate("/SignUp/10")}>Go Sign Up</button>
            <div className="Login">
                <img src={logo}></img>
                <h1 className="Titulo">Login - Barbearia do Nariz</h1>
                <input type='text' placeholder='Digite seu Usuario' value={user} onChange={(e) => setUser(e.target.value)} />
                <br />
                <input type='password' placeholder='Digite sua Senha' value={password} onChange={(e) => setPassword(e.target.value)} />
                <br />
                <button onClick={enviaDados}>Enviar</button>
            </div>
        </div>
    )
}
export default Login;