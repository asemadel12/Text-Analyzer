import React, { useState } from "react";
import AuthForm from "../components/AuthForm/AuthForm";
import { register as registerService } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [spinner, setSpinner] = useState(false);

    const navigate = useNavigate();
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        setSpinner(true);
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const result = await registerService(form);
            if (result.data.user) {
                // setSuccess('Account created successfully !');
                localStorage.setItem('token', result.data.token);
                localStorage.setItem('user', JSON.stringify(result.data.user));
                // setForm({ username: "", password: "" });
                navigate('/home');
            }

        } catch (err) {
            setError(err.data.errors);
        }
        finally {
            setSpinner(false);
        }
    };

    return (
        <AuthForm
            form={form}
            onChange={handleChange}
            onSubmit={handleSubmit}
            error={error}
            success={success}
            buttonLabel={spinner ? (<div
                className="d-flex justify-content-center align-items-center"
            >
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>) : (<button type="submit" className="btn btn-primary w-100 mb-3">
                Register
            </button>)}
            formHeaderLabel="Register new account"
            haveAccount={true}
        />
    );
}
