"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { fetchJSON } from "@/lib/fetchJSON";

// responsavel pela interação do usuario

export default function LoginPage() {
    const [username, setUsername] = useState(""); // campo para digitar o username
    const [password, setPassword] = useState(""); // campo para digitar a senha
    const [error, setError] = useState(""); // mensagem de erro

    const router = useRouter(); //rotas de navegção

    //método para enviar o login
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // evita o recarregamento da página
        setError("");

        try {
            const data = await fetchJSON("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });
            if (data.success) {
                //armazenar as informações do usuário no localStorage
                localStorage.setItem("token", data.token); //aramazena o token
                localStorage.setItem("userRole", data.usuario.tipo);// armazena afunção do usuário
                router.push("/dashboard");
            } else {
                setError(data.error || "Falha de Login");
            }
        } catch (error) {
            console.error("Login Failed:", error);
            setError("Erro de Servidor");
        }

    }

    //reactDOM
    return (
        <div style={{ fontFamily: "Arial, sans-serif", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "#f4f4f4" }}>
            <div style={{ backgroundColor: "white", padding: "40px", borderRadius: "8px", boxShadow: "0 0 10px rgba(0,0,0,0.1)", width: "100%", maxWidth: "400px" }}>
                <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#333" }}>Login</h2>
                {error && <p style={{ color: "red", textAlign: "center", marginBottom: "20px" }}>{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "15px" }}>
                        <label htmlFor="username" style={{ display: "block", marginBottom: "5px", color: "#555" }}>Username</label>
                        <input
                            type="text"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "16px" }}
                        />
                    </div>
                    <div style={{ marginBottom: "20px" }}>
                        <label htmlFor="password" style={{ display: "block", marginBottom: "5px", color: "#555" }}>Senha</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            style={{ width: "100%", padding: "10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "16px" }}
                        />
                    </div>
                    <button type="submit" style={{ width: "100%", padding: "12px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", fontSize: "16px", cursor: "pointer" }}>Entrar</button>
                </form>
                <p style={{ textAlign: "center", marginTop: "20px" }}>
                    <Link href="/" style={{ color: "#007bff", textDecoration: "none" }}>Voltar à página inicial</Link>
                    <br />
                    <Link href="/register" style={{ color: "#007bff", textDecoration: "none" }}>Registrar Usuário</Link>
                </p>
            </div>
        </div>
    );
}