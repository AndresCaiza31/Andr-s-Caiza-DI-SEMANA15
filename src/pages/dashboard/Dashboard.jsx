import { Link, useNavigate } from 'react-router'
import Header from '../../components/header/Header'
import Footer from '../../components/footer/Footer'
import "./dashboard.css" 

const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <>
            <Header />
            <main className="dashboard__container">
                <h1>Admin Dashboard</h1>
                <p>Bienvenido a la aplicación</p>
                <button onClick={() => navigate("/")}>
                    Regresar
                </button>
            </main>
            <Footer />
        </>
    )
}

export default Dashboard