import React, { useState } from "react";
import { Link } from "react-router-dom";
import parseProtocol from 'axios/unsafe/helpers/parseProtocol.js';
import './authform-style.css';
import { Typewriter } from "react-simple-typewriter";

export default function AuthForm({ form, onChange, onSubmit, error, success, buttonLabel, formHeaderLabel, haveAccount, formError }) {
    return (
        <div className="form-container w-100 row d-flex justify-content-center align-items-center">
            <div className="col-12 first-container col-md-5 d-flex flex-column justify-content-center align-items-center">
                <div style={{ boxShadow: "rgb(38, 57, 77) 0px 20px 30px -10px" }} className="text-center rounded p-1">

                    <div className="d-flex justify-content-center">
                        <img src="/images/ai3.jpg" alt="AI"
                            className=" rounded ai-image shadow" />
                    </div>
                    <div>
                        <p className="mt-1 text-white animated-text" style={{ fontSize: "1.1rem" }}>
                            <Typewriter
                                words={['Type your text, let AI analyze', 'Instant sentiment analysis with AI']}
                                loop={0}
                                cursor
                                deleteSpeed={20}
                                cursorStyle="|"
                                cursorColor="black"
                                typeSpeed={55}
                                delaySpeed={700}
                            />
                        </p>
                    </div>
                </div>
            </div>
            <div className="col-12 mt-4 mt-md-0 col-md-7 container" style={{ maxWidth: "600px" }}>
                <div className="card mb-2 align-items-center">
                    <img style={{ width: "30%" }} src="/images/logo.png" />
                </div>
                <div className="card shadow-sm p-4">
                    <h3 className="mb-4 text-center">{formHeaderLabel}</h3>

                    {success && (
                        <div className="alert alert-success" role="alert">
                            {success}
                        </div>
                    )}
                    {formError && <div className="alert alert-danger">{formError}</div>}

                    <form onSubmit={onSubmit}>
                        <div className="form-floating mb-3">
                            <input
                                type="text"
                                className="form-control"
                                id="username"
                                name="username"
                                value={form.username}
                                onChange={onChange}
                                placeholder="Username"
                                required
                            />
                            <label htmlFor="username">Username</label>
                        </div>
                        {error.username &&
                            error.username.map((msg, i) => (
                                <p key={i} className="text-danger small mb-2">
                                    {msg}
                                </p>
                            ))}

                        <div className="form-floating mb-3">
                            <input
                                type="password"
                                className="form-control"
                                id="password"
                                name="password"
                                value={form.password}
                                onChange={onChange}
                                placeholder="Password"
                                required
                            />
                            <label htmlFor="password">Password</label>
                        </div>
                        {error.password &&
                            error.password.map((msg, i) => (
                                <p key={i} className="text-danger small mb-2">
                                    {msg}
                                </p>
                            ))}

                        {buttonLabel}

                        <div className="text-center">
                            {haveAccount ? (
                                <span>
                                    Already have an account?{" "}
                                    <Link to="/login" className="text-decoration-none">
                                        Login
                                    </Link>
                                </span>
                            ) : (
                                <span>
                                    Don’t have an account?{" "}
                                    <Link to="/register" className="text-decoration-none">
                                        Register
                                    </Link>
                                </span>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div >
    );

}
