'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import './Pix.css';

export default function PixPage() {
  const router = useRouter();

  return (
    <div className="pix-container">

      {/* LOGO + TEXTO */}
      <div className="pix-logo">
        <Image src="/logo.png" width={170} height={170} alt="Logo" />
         </div>

      {/* TÍTULO */}
      <h2 className="pix-title">Faça um pix do valor desejado:</h2>

      {/* LOGO DO PIX */}
      <div className="pix-pixlogo">
        <Image src="/pix.png" width={160} height={160} alt="Pix Logo" />
      </div>

      {/* QR + TEXTO LADO A LADO */}
      <div className="pix-content">
        <Image
          src="/qrcode.png"
          width={230}
          height={230}
          alt="QR Code"
          className="pix-qrcode"
        />

        <div className="pix-info">
          <p><strong>Chave Pix:</strong> 540.425.598-67</p>
          <p><strong>Nome:</strong> Laura Fernanda de Oliveira Barros</p>
          <p><strong>Banco:</strong> 260 - Nu Pagamentos S.A.</p>
          <p><strong>Identificador:</strong> RMyRWhf3YY</p>
        </div>
      </div>

      {/* TEXTO FINAL */}
      <p className="pix-footer">
        Esse dinheiro será direcionado para arrecadações de instituições e projetos
      </p>

      {/* BOTÃO */}
      <button className="btn-cancelar" onClick={() => router.push('/')}>
        Cancelar
      </button>

    </div>
  );
}
