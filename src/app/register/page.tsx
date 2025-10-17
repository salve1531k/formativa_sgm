"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { fetchJSON } from "@/lib/fetchJSON";

export default function RegisterPage(){
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [tipo, setTipo] = useState('tecnico');
    const [error, setError] = useState('');
    const [creating, setCreating] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) =>{
        e.preventDefault();
        setError(''); setCreating(true);
        try{
            const data = await fetchJSON('/api/usuarios', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ username, password, tipo }) });
            if(data.success){
                router.push('/login');
            } else setError(String(data.error));
        }catch(err){ setError(String(err)); }
        finally{ setCreating(false); }
    }

    return (
        <div style={{ fontFamily: 'Arial, sans-serif', display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh', backgroundColor:'#f4f4f4' }}>
            <div style={{ backgroundColor:'#fff', padding:32, borderRadius:8, boxShadow:'0 0 10px rgba(0,0,0,0.1)', width:'100%', maxWidth:420 }}>
                <h2 style={{textAlign:'center'}}>Registrar Usuário</h2>
                {error && <p style={{color:'red'}}>{error}</p>}
                <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column', gap:12}}>
                    <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Username" required />
                    <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Senha" type="password" required />
                    <select value={tipo} onChange={(e)=>setTipo(e.target.value)}>
                        <option value="tecnico">Técnico</option>
                        <option value="gerente">Gerente</option>
                        <option value="admin">Admin</option>
                    </select>
                    <button type="submit" disabled={creating}>{creating? 'Criando...':'Registrar'}</button>
                </form>
            </div>
        </div>
    );
}
