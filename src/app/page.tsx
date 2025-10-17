"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <header style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ color: "#333" }}>Bem-Vindo ao Sistema de Gestão de Manutenção</h1>
        <p style={{ color: "#666" }}>Gerencie livros, empréstimos e usuários de forma eficiente.</p>
      </header>

      <nav style={{ marginBottom: "40px", textAlign: "center" }}>
        <ul style={{ listStyle: "none", padding: 0, display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          {!isLoggedIn ? (
            <li>
              <Link href="/login" style={{ textDecoration: "none", color: "#007bff", fontSize: "18px", padding: "10px 20px", border: "1px solid #007bff", borderRadius: "5px", transition: "background-color 0.3s" }}>
                Login
              </Link>
            </li>
          ) : (
            <>
              <li>
                <Link href="/dashboard" style={{ textDecoration: "none", color: "#007bff", fontSize: "18px", padding: "10px 20px", border: "1px solid #007bff", borderRadius: "5px", transition: "background-color 0.3s" }}>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/books" style={{ textDecoration: "none", color: "#007bff", fontSize: "18px", padding: "10px 20px", border: "1px solid #007bff", borderRadius: "5px", transition: "background-color 0.3s" }}>
                  Livros
                </Link>
              </li>
              <li>
                <Link href="/loans" style={{ textDecoration: "none", color: "#007bff", fontSize: "18px", padding: "10px 20px", border: "1px solid #007bff", borderRadius: "5px", transition: "background-color 0.3s" }}>
                  Empréstimos
                </Link>
              </li>
              <li>
                <button onClick={handleLogout} style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "10px 20px", borderRadius: "5px", cursor: "pointer", fontSize: "18px" }}>
                  Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </nav>

      <main style={{ textAlign: "center" }}>
        {!isLoggedIn ? (
          <p>Por favor, faça login para acessar as funcionalidades do sistema.</p>
        ) : (
          <p>Você está logado. Navegue pelas opções acima para gerenciar o sistema.</p>
        )}
      </main>
    </div>
  );
}
