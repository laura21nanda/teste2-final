'use client';

import Link from 'next/link';
import useOng from '../hooks/useOng';
import './ong.css';

export default function Ong() {
  const { form, handleChange, handleRegister } = useOng();

  return (
    <section className="page-section">
      <div className="formulario">
        <form onSubmit={handleRegister} className="form-box">
          <div className="logoTexto">
            <img className="logo" src="/logo.png" alt="logotipo" />
            <h2 className="tit">Cadastro ONG´s</h2>
          </div>

          <div className="form-grid">
            <div>
              <label>Nome</label>
              <input
                type="text"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Digite o nome da ONG"
                required
              />
            </div>

            <div>
              <label>Telefone</label>
              <input
                type="tel"
                name="telefone"
                value={form.telefone}
                onChange={handleChange}
                placeholder="(00) 00000-0000"
                required
              />
            </div>

            <div>
              <label>E-mail</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="exemplo@email.com"
                required
              />
            </div>

            <div>
              <label>Data de fundação</label>
              <input
                type="date"
                name="dataFundacao"
                value={form.dataFundacao}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label>CNPJ/CPF</label>
              <input
                type="text"
                name="documento"
                value={form.documento}
                onChange={handleChange}
                placeholder="Digite o CNPJ ou CPF"
                required
              />
            </div>

            <div>
              <label>Cidade</label>
              <input
                type="text"
                name="cidade"
                value={form.cidade}
                onChange={handleChange}
                placeholder="Digite a cidade"
                required
              />
            </div>

            <div>
              <label>Senha</label>
              <input
                type="password"
                name="senha"
                value={form.senha}
                onChange={handleChange}
                placeholder="Digite sua senha"
                required
              />
            </div>

            <div>
              <label>Estado</label>
              <input
                type="text"
                name="estado"
                value={form.estado}
                onChange={handleChange}
                placeholder="Digite o estado"
                required
              />
            </div>
          </div>

          <div className="btn-cont">
            <button type="submit">Finalizar</button>
          </div>
          
          <p className="mini-note">Usuário? <Link href="/registro-usuario" className="link-inline">Cadastre aqui!</Link></p>

          <p className="mini-note">Já tem uma conta? <Link href="/login" className="link-inline">Entrar</Link></p>

        </form>
      </div>
    </section>
  );
}
