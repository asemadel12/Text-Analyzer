import React, { useState } from "react";
import AuthForm from "../components/AuthForm/AuthForm";
import { login as loginService } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [formError, setFromError] = useState("");
    const [spinner, setSpinner] = useState(false);

    const navigate = useNavigate();
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        setSpinner(true);
        setError('');
        setFromError('');
        e.preventDefault();
        try {
            const result = await loginService(form);
            if (result.data.user) {
                localStorage.setItem('token', result.data.token);
                localStorage.setItem('user', JSON.stringify(result.data.user));
                navigate('/home');
            }

            if (result.data.original.message)
                setFromError(result.data.original.message);
        } catch (error) {

        }
        finally {
            setSpinner(false);
        }
    };

    return (
        < AuthForm
            form={form}
            onChange={handleChange}
            onSubmit={handleSubmit}
            error={error}
            success={''}
            buttonLabel={spinner ? (<div
                className="d-flex justify-content-center align-items-center"
            >
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>) : (<button type="submit" className="btn btn-primary w-100 mb-3">
                Login
            </button>)}
            formHeaderLabel="Login"
            haveAccount={false}
            formError={formError}
        />
    );
}
