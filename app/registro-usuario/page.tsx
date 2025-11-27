'use client';
import Link from 'next/link';
import useRegistro from '../hooks/useRegistro';
import './Registro.css';

export default function Registro() {
  const { form, handleChange, handleRegister } = useRegistro();

  return (
    <section className="page-section">
      <div className="formulario">
        <form onSubmit={handleRegister} className="form-box">
          <div className="logoTexto">
            <img className="logo" src="/logo.png" alt="logotipo" />
            <h2 className='tit'>Cadastro Usuário</h2>
          </div>

          <label>Nome</label>
          <input
            onChange={handleChange}
            type="text"
            name="nome"
            placeholder="Nome completo"
            value={form.nome}
          />

          <label>Email</label>
          <input
            onChange={handleChange}
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
          />

          <label>Data de Nascimento</label>
          <input
            onChange={handleChange}
            type="date"
            name="data_nascimento"
            placeholder="Data de Nascimento"
            value={form.data_nascimento}
          />

          <label>Senha</label>
          <input
            onChange={handleChange}
            type="password"
            name="senha"
            placeholder="Senha"
            value={form.senha}
          />

          <div className="btn-cont">
            <button type="submit">Finalizar</button>
          </div>
          <p className="mini-note">Cadastre sua ONG aqui! <Link href="/registro-ong" className="link-inline">Cadastre agora</Link></p>

          <p className="mini-note">Já tem uma conta? <Link href="/login" className="link-inline">Entrar</Link></p>

        </form>
      </div>
    </section>
  );
}
