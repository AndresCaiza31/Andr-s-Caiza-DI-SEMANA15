import { Link } from 'react-router'
import Header from '../../components/header/Header.jsx'
import Footer from '../../components/footer/Footer.jsx'
import { useState } from 'react'
import { registerUser } from "../../services/authService.js"
import "./Register.css"

const Register = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [lastname, setLastname] = useState("");
    const [cedula, setCedula] = useState("");


    const handleSumbit = async (e) => {
        e.preventDefault();
        try {
            await registerUser(email, password);
            alert("Usuario registrado correctamente")
        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div>
            <Header />
            <section className="register__container">
                <h3 className="register__title" >Registro</h3>
                <form onSubmit={handleSumbit}>
                    <input type="email" placeholder='Correo electrónico' value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" placeholder='Contraseña' value={password} onChange={(e) => setPassword(e.target.value)} />
                    <input type="name" placeholder='Nombre' value={name} onChange={(e) => setName(e.target.value)} />
                    <input type="lasrname" placeholder='Apellido' value={lastname} onChange={(e) => setLastname(e.target.value)} />
                    <input type="cedula" placeholder='Cedula' value={cedula} onChange={(e) => setCedula(e.target.value)} />
                    <button type='submit'>Registrarse</button>
                </form>
            </section>
            <Footer />
        </div>
    )
}

export default Register