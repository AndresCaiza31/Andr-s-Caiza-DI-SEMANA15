import Footer from "../../components/footer/Footer"
import Header from "../../components/header/Header"
import { useState } from "react"
import { loginUser } from "../../services/authService"
import { useNavigate } from "react-router"
import "./login.css"

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSumbit = async (e) => {
            e.preventDefault();
            try {
                await loginUser(email, password);
                alert("Inicio de sesión exitoso");
                navigate("/dashboard");
            } catch (error) {
                alert("Correo o contraseña incorrecta");
            }
        };

    return (
        <>
            <Header/>
            <section className="login__container">
                <h3 className="login__title" >Inicio de sesión</h3>
                <form onSubmit={handleSumbit}>
                    <input type="email" placeholder='Correo Electrónico' value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" placeholder='Contraseña' value={password} onChange={(e) => setPassword(e.target.value)} />
                    <button type='submit'>Registrarse</button>
                </form>
            </section>
            <Footer/>
        </>

    )
}

export default Login