"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchJSON } from '@/lib/fetchJSON';

type Book = { _id: string; titulo: string; autor: string; isbn: string; status: string };

export default function BooksPage(){
    const [books, setBooks] = useState<Book[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const fetchBooks = async (q?: string) =>{
        setLoading(true);
        setError('');
        try{
            const url = q ? `/api/books?search=${encodeURIComponent(q)}` : '/api/books';
            const data = await fetchJSON(url);
            if(data.success) setBooks(data.data || []);
            else setError(String(data.error));
        }catch(err){
            setError(String(err));
        }finally{ setLoading(false); }
    }

    useEffect(()=>{ fetchBooks(); }, []);

    const onSearch = (e: React.FormEvent) =>{
        e.preventDefault();
        fetchBooks(search);
    }

    // create book form state
    const [newTitulo, setNewTitulo] = useState('');
    const [newAutor, setNewAutor] = useState('');
    const [newIsbn, setNewIsbn] = useState('');
    const [creatingBook, setCreatingBook] = useState(false);

    const createBook = async (e: React.FormEvent) =>{
        e.preventDefault();
        setCreatingBook(true);
        try{
            const data = await fetchJSON('/api/books', { method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ titulo: newTitulo, autor: newAutor, isbn: newIsbn }) });
            if(data.success){
                setNewTitulo(''); setNewAutor(''); setNewIsbn('');
                fetchBooks();
            } else {
                setError(String(data.error));
            }
        }catch(err){ setError(String(err)); }
        finally{ setCreatingBook(false); }
    }

    // create member form state
    const [mNome, setMNome] = useState('');
    const [mEmail, setMEmail] = useState('');
    const [mTelefone, setMTelefone] = useState('');
    const [creatingMember, setCreatingMember] = useState(false);

    const createMember = async (e: React.FormEvent) =>{
        e.preventDefault();
        setCreatingMember(true);
        try{
            const data = await fetchJSON('/api/members', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ nome: mNome, email: mEmail, telefone: mTelefone }) });
            if(data.success){
                setMNome(''); setMEmail(''); setMTelefone('');
            } else {
                setError(String(data.error));
            }
        }catch(err){ setError(String(err)); }
        finally{ setCreatingMember(false); }
    }

    return (
        <div style={{ fontFamily: "Arial, sans-serif", padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
            <header style={{ marginBottom: "20px" }}>
                <h2 style={{ color: "#333" }}>Gerenciamento de Livros</h2>
                <nav style={{ marginTop: "10px" }}>
                    <Link href="/dashboard" style={{ textDecoration: "none", color: "#007bff", marginRight: "20px" }}>Voltar ao Dashboard</Link>
                    <Link href="/" style={{ textDecoration: "none", color: "#007bff" }}>Página Inicial</Link>
                </nav>
            </header>

            <form onSubmit={onSearch} style={{ marginBottom: "20px", display: "flex", gap: "10px", alignItems: "center" }}>
                <input
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                    placeholder="Buscar por título ou autor"
                    style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px", flex: 1 }}
                />
                <button type="submit" style={{ padding: "10px 20px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Buscar</button>
            </form>

            {loading && <p style={{ color: "#666" }}>Carregando...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "40px", boxShadow: "0 0 10px rgba(0,0,0,0.1)" }}>
                <thead>
                    <tr style={{ backgroundColor: "#f8f9fa" }}>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Título</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Autor</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>ISBN</th>
                        <th style={{ padding: "12px", border: "1px solid #ddd", textAlign: "left" }}>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map((b)=> (
                        <tr key={b._id} style={{ borderBottom: "1px solid #ddd" }}>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{b.titulo}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{b.autor}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{b.isbn}</td>
                            <td style={{ padding: "12px", border: "1px solid #ddd" }}>{b.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
                <section style={{ flex: 1, minWidth: "300px" }}>
                    <h3 style={{ color: "#333", marginBottom: "15px" }}>Adicionar Livro</h3>
                    <form onSubmit={createBook} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <input value={newTitulo} onChange={(e)=>setNewTitulo(e.target.value)} placeholder="Título" required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} />
                        <input value={newAutor} onChange={(e)=>setNewAutor(e.target.value)} placeholder="Autor" required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} />
                        <input value={newIsbn} onChange={(e)=>setNewIsbn(e.target.value)} placeholder="ISBN" required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} />
                        <button type="submit" disabled={creatingBook} style={{ padding: "12px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>{creatingBook? 'Criando...':'Criar Livro'}</button>
                    </form>
                </section>

                <section style={{ flex: 1, minWidth: "300px" }}>
                    <h3 style={{ color: "#333", marginBottom: "15px" }}>Adicionar Usuário</h3>
                    <form onSubmit={createMember} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <input value={mNome} onChange={(e)=>setMNome(e.target.value)} placeholder="Nome" required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} />
                        <input value={mEmail} onChange={(e)=>setMEmail(e.target.value)} placeholder="Email" required style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} />
                        <input value={mTelefone} onChange={(e)=>setMTelefone(e.target.value)} placeholder="Telefone" style={{ padding: "10px", border: "1px solid #ccc", borderRadius: "4px" }} />
                        <button type="submit" disabled={creatingMember} style={{ padding: "12px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>{creatingMember? 'Criando...':'Criar Usuário'}</button>
                    </form>
                </section>
            </div>
        </div>
    );
}
