import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from '../../services/auth';
import './layout-style.css';
import PreviousResult from './../../pages/Previous_Result';

export default function Layout() {
    const navigate = useNavigate();
    const [username, setUsername] = useState(JSON.parse(localStorage.getItem('user')).username);

    const handleLogout = () => {
        logout();
        navigate('/login');
    }
    return (
        <div>
            <nav className="navbar navbar-expand-lg navigation-bar p-2 w-100">
                <div className="container-fluid">
                    <Link className="ms-3" to="/home">
                        <img style={{ width: "70px" }} src="/images/logo.png" alt="logo" />
                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <div className="d-flex justify-content-center h5 flex-grow-1">
                            <Link className="layout-link mx-3" to="/home">Home</Link>
                            <Link className="layout-link mx-3" to="/PreviousResult">Previous Result</Link>
                        </div>
                        <div className="d-flex align-items-center justify-content-end">
                            <p className="text-white h6 me-3" style={{ fontSize: "13px" }}>
                                Hi, {username}
                            </p>
                            <button className="logout-btn btn btn-danger me-3" onClick={handleLogout}>Logout</button>
                        </div>
                    </div>
                </div>
            </nav>
            <div className="d-flex justify-content-center">
                <div
                    style={{ background: "gray", height: "1px", width: "40%" }}
                    className="mt-4"
                ></div>
            </div>
        </div>
    )
}