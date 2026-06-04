import { Link, useNavigate } from "react-router-dom";

export const Navbar = () => {
    const navigate = useNavigate();
    const isLoggedIn = !!sessionStorage.getItem("token");

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="container">
                <Link to="/">
                    <span className="navbar-brand mb-0 h1">React Boilerplate</span>
                </Link>

                <div className="ml-auto d-flex gap-2">
                    {!isLoggedIn ? (
                        <>
                            <Link to="/login">
                                <button className="btn btn-outline-primary me-2">Login</button>
                            </Link>
                            <Link to="/signup">
                                <button className="btn btn-primary">Crear cuenta</button>
                            </Link>
                        </>
                    ) : (
                        <button className="btn btn-danger" onClick={handleLogout}>
                            Cerrar sesión
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
};
