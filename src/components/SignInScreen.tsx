import { jwtDecode } from "jwt-decode";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../Api/auth";
import "../css/Login.css";


export function inspectToken(token: string) {
    try {
        const decoded: any = jwtDecode(token)
        return decoded;
    } catch (error) {
        console.error("Invalid token", error);
        return null;
    }
}

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            const response = await login(email, password);
            const decodedToken = inspectToken(response.token);
            const role = decodedToken.role;
            if (role === "admin") {
                navigate("/admin");
            } else if (role === "manager") {
                navigate("/manager");
            } else if (role === "employee") {
                navigate("/employee");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || "Invalid credentials");
        }
    };
    return (
        <div className="login-container">
            <div className="login-box">
                <img
                    alt="NovaDesk"
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                    className="login-logo"
                />
                <h2 className="login-title">Sign in to NovaDesk</h2>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="email" className="login-label">
                        Email address
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="login-input"
                    />

                    <label htmlFor="password" className="login-label">
                        Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="login-input"
                    />

                    {error && <p className="login-error">{error}</p>}

                    <button type="submit" className="login-button">
                        Sign in
                    </button>
                </form>


            </div>
        </div>
    );
}
