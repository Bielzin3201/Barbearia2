import { useState } from 'react';
import '../../App.css';
import logo from '../../logo.png';
import { useParams } from 'react-router-dom';

function SignUp() {
  const { idUser } = useParams();
  const [user, setUser] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function enviaDados() {
    alert('Cadastro Realizado com sucesso Enviado com Sucesso!')
  }

  return (
    <div>
      <div className="SignUp">
        <span>Sign Up {idUser}</span>
        <img src={logo}></img>
        <h1 className="Titulo">Sign Up - Barbearia do Nariz</h1>
        <input type='text' placeholder='Digite seu Usuario' value={user} onChange={(e) => setUser(e.target.value)} />
        <br />
        <input type='text' placeholder='Digite seu E-Mail' value={email} onChange={(e) => setEmail(e.target.value)} />
        <br />
        <input type='password' placeholder='Digite sua Senha' value={password} onChange={(e) => setPassword(e.target.value)} />
        <br />
        <button onClick={enviaDados}>Enviar</button>
        
      </div>
    </div>
  );
}

export default SignUp;