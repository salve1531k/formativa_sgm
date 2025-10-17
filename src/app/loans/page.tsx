"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { fetchJSON } from '@/lib/fetchJSON';

type Book = { _id:string; titulo:string; status:string };
type Member = { _id:string; nome:string };
type Loan = { _id: string; book: Book | string; member: Member | string; dataEmprestimo: string; dataPrevistaDevolucao: string; dataDevolucao?: string | null };

export default function LoansPage(){
    const [loans, setLoans] = useState<Loan[]>([]);
    const [overdueOnly, setOverdueOnly] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [books, setBooks] = useState<Book[]>([]);
    const [members, setMembers] = useState<Member[]>([]);

    const [bookId, setBookId] = useState('');
    const [memberId, setMemberId] = useState('');
    const [dataPrevista, setDataPrevista] = useState('');

    const fetchLoans = useCallback(async () =>{
        setLoading(true); setError('');
        try{
            const url = `/api/loans${overdueOnly? '?overdue=true':''}`;
            const data = await fetchJSON(url);
            if(data.success) setLoans(data.data || []);
            else setError(String(data.error));
        }catch(err){ setError(String(err)); }
        finally{ setLoading(false); }
    }, [overdueOnly]);

    const fetchBooks = useCallback(async () =>{
        try{
            const data = await fetchJSON('/api/books');
            if(data.success) setBooks(data.data || []);
        }catch(err){ console.error(err); }
    }, []);

    const fetchMembers = useCallback(async () =>{
        try{
            const data = await fetchJSON('/api/members');
            if(data.success) setMembers(data.data || []);
        }catch(err){ console.error(err); }
    }, []);

    useEffect(()=>{
        // fetch all data when page loads or when dependencies change
        (async ()=>{
            await fetchLoans();
            await fetchBooks();
            await fetchMembers();
        })();
    }, [fetchLoans, fetchBooks, fetchMembers]);

    const createLoan = async (e: React.FormEvent) =>{
        e.preventDefault();
        if(!bookId || !memberId || !dataPrevista) return setError('Preencha todos os campos');
        try{
            const data = await fetchJSON('/api/loans', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ bookId, memberId, dataPrevistaDevolucao: dataPrevista }) });
            if(data.success){
                setBookId(''); setMemberId(''); setDataPrevista('');
                fetchLoans(); fetchBooks();
            } else setError(String(data.error));
        }catch(err){ setError(String(err)); }
    }

    const returnLoan = async (loanId:string) =>{
        try{
            const data = await fetchJSON('/api/loans', { method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ loanId }) });
            if(data.success){ fetchLoans(); fetchBooks(); }
            else setError(String(data.error));
        }catch(err){ setError(String(err)); }
    }

    return (
        <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
            <header style={{ marginBottom: "20px" }}>
                <h2 style={{ color: "#333" }}>Gerenciamento de Empréstimos</h2>
                <nav style={{ marginTop: "10px" }}>
                    <Link href="/dashboard" style={{ textDecoration: "none", color: "#007bff", marginRight: "20px" }}>Voltar ao Dashboard</Link>
                    <Link href="/" style={{ textDecoration: "none", color: "#007bff" }}>Página Inicial</Link>
                </nav>
            </header>

            <label style={{ display: 'block', marginBottom: '20px', fontSize: "16px" }}>
                <input type="checkbox" checked={overdueOnly} onChange={(e)=>setOverdueOnly(e.target.checked)} style={{ marginRight: "10px" }} />
                Mostrar apenas atrasados
            </label>

            {loading && <p style={{ color: "#666" }}>Carregando...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "40px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
                <thead>
                    <tr style={{ backgroundColor: "#f8f9fa" }}>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Livro</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Usuário</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Emprestado em</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Prevista</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Devolução</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {loans.map(l=> (
                        <tr key={l._id} style={{ borderBottom: "1px solid #ddd" }}>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{typeof l.book === 'object' ? (l.book as Book).titulo : String(l.book ?? '—')}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{typeof l.member === 'object' ? (l.member as Member).nome : String(l.member ?? '—')}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{new Date(l.dataEmprestimo).toLocaleDateString()}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{new Date(l.dataPrevistaDevolucao).toLocaleDateString()}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{l.dataDevolucao? new Date(l.dataDevolucao).toLocaleDateString() : '—'}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>
                                {!l.dataDevolucao && <button onClick={()=>returnLoan(l._id)} style={{ padding: "8px 12px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Registrar Devolução</button>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <section style={{ marginTop: "40px" }}>
                <h3 style={{ color: "#333", marginBottom: "15px" }}>Criar Empréstimo</h3>
                <form onSubmit={createLoan} style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: "480px" }}>
                    <select value={bookId} onChange={(e)=>setBookId(e.target.value)} required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }}>
                        <option value="">Selecione um livro (Disponível)</option>
                        {books.filter(b=>b.status==='Disponível').map(b => <option key={b._id} value={b._id}>{b.titulo}</option>)}
                    </select>
                    <select value={memberId} onChange={(e)=>setMemberId(e.target.value)} required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }}>
                        <option value="">Selecione um usuário</option>
                        {members.map(m => <option key={m._id} value={m._id}>{m.nome}</option>)}
                    </select>
                    <input type="date" value={dataPrevista} onChange={(e)=>setDataPrevista(e.target.value)} required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} />
                    <button type="submit" style={{ padding: "12px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Criar Empréstimo</button>
                </form>
            </section>
        </div>
    );
}
