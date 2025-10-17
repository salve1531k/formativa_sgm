"use client";

import DashBoardTecnico from "@/app/componentes/DashboardTecnico";
import DashboardAdmin from "@/app/componentes/DashboardAdmin";
import DashboardGerente from "@/app/componentes/DashboardGerente";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage(){
    const router = useRouter();
    const [userRole, setUserRole] = useState<string | null>(null);

    useEffect(()=>{
        const role = localStorage.getItem("userRole");
        if(!role) {
            router.push("/login");//redireciona para o login caso perca a userRole
        }else{
            setUserRole(role);
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userRole");
        router.push("/");
    };

    const renderDashboard = () => {
        if( userRole?.toLowerCase() === "admin"){
            return <DashboardAdmin />;
        } else if (userRole === "gerente"){
            return <DashboardGerente />;
        } else if (userRole === "tecnico"){
            return <DashBoardTecnico/>;
        }
    };

    return (
        <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px", borderBottom: "1px solid #ccc", paddingBottom: "20px" }}>
                <h1 style={{ color: "#333" }}>Bem-Vindo ao Dashboard</h1>
                <nav style={{ display: "flex", gap: "20px", alignItems: "center" }}>
                    <Link href="/books" style={{ textDecoration: "none", color: "#007bff", padding: "10px 15px", border: "1px solid #007bff", borderRadius: "5px" }}>Livros</Link>
                    <Link href="/loans" style={{ textDecoration: "none", color: "#007bff", padding: "10px 15px", border: "1px solid #007bff", borderRadius: "5px" }}>Empréstimos</Link>
                    <button onClick={handleLogout} style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "10px 15px", borderRadius: "5px", cursor: "pointer" }}>Logout</button>
                </nav>
            </header>
            <main>
                {renderDashboard()}
            </main>
        </div>
    );
}
