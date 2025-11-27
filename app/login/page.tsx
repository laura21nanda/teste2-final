'use client';

import Link from 'next/link';
import './login.css';
import { useLogin } from '../hooks/useLogin';

export default function Login() {
  const { form, handleChange, handleLogin } = useLogin();

  return (
    <section className="page-section">
      <div className="formulario">
        <form onSubmit={handleLogin} className="form-box">
          <div className="logoTexto">
            <img className="logo" src="/logo.png" alt="logotipo" />
          </div>

          <label htmlFor="usuario">Email</label>
          <input
            onChange={handleChange}
            type="text"
            name="email"
            id="email"
            placeholder="Digite seu email"
            value={form.email}
          />

          <label htmlFor="senha">Senha</label>
          <input
            onChange={handleChange}
            type="password"
            name="senha"
            id="senha"
            placeholder="Digite sua senha"
            value={form.senha}
          />

          <button type="submit" className="primary-btn">Entrar</button>

          <p className="mini-note">Não tem uma conta? <Link href="/registro-usuario" className="link-inline">Cadastre-se</Link></p>

        </form>
      </div>

      <div className="image" aria-hidden="true"></div>
    </section>
  );
}
