import Link from "next/link";

export default function Navbar() {
  return (
    <header className='Navbar'>
        
         <div className="logo">
         <img className="logo-img" src="logo.png" alt="logotipo" />
        </div>
          <nav>
            <li><a href="#sobre">Sobre nós</a></li>
            <li><a href="#dados">Dados</a></li>
            <li><Link href="/login">Envolva-se</Link></li>
        </nav>
        <Link href="/pix" className="Doeaqui">Doe Aqui</Link>

      </header>
  );
}