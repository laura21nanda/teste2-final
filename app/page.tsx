'use client';

import Link from 'next/link';
import './Home.css';
import Navbar from './components/Navbar';

export default function Home() {
  return (
    <section>
     <main className='Home-container'>
      
      <Navbar/>

      <div className="Banner">
            <div className='banner-img'>
        <img className="banner" src="Banner.png" alt="banner" />
      </div>
      </div>
      <div className='Texto-principal'>
        <p>
          Milhares de pessoas ainda enfrentam a insegurança alimentar todos os dias.
          Nosso objetivo é mudar essa realidade, conectando quem pode doar com quem mais precisa.
          Aqui, você pode fazer a diferença - seja doando alimentos, tempo ou esperança.
          Encontre pontos de coleta, conheça projetos sociais e participe dessa rede solidária
          que transforma vidas, um prato de comida por vez.
        </p>
      </div>

      <div className='card-doar'>
        <div className='card-img'>
          <img  className='img-card' src="card.png" alt="imagem" />
        </div>
        <div className='texto-card'>
          <h1>Doe alimentos aqui</h1>
          <p>
            Através das doações, conectamos quem quer ajudar com quem mais precisa.
            Transforme sua solidariedade em alimento e ajude a escrever
            novas histórias de esperança.
          </p>
        </div>
        <a href="https://linktr.ee/doacoesitape" target="_blank" rel="noopener noreferrer" className="Doehoje">Doe hoje</a>
      </div>

      <div className='frase'>
        <p>
          Enquanto houver um prato vazio, nossa missão não termina.
        </p>
      </div>

      <div className='card2-doar'>
        <div className='card-img'>
          <img  className='img-card' src="card2.png" alt="imagem" />
        </div>
        <div className='texto-card'>
          <h1>Cada centavo conta</h1>
          <p>
            Ao doar um valor simbólico, você faz parte de uma 
            rede que acredita em um mundo sem fome. Cada centavo doado
             se transforma em alimento, dignidade e esperança para quem mais precisa.
          </p>
        </div>
        <a href="https://paybox.doare.org/paybox?payboxId=bf0ce167-7da8-4359-a110-29d7d67effd5&_gl=1*io7a35*_gcl_aw*R0NMLjE3NjQyNTE3NjQuQ2owS0NRaUFpcURKQmhDWEFSSXNBQmsya1NuelctbzNBTVJsZVdIenFzRVdHalFLdHUyRUdkNE4yZ2lhaVNNU0pBUTNDMHR1a3BBdE1GMGFBcnBPRUFMd193Y0I.*_gcl_au*MTc2ODk3MzExMy4xNzYxMjMzNDc4*_ga*OTQwOTQzMzA0LjE3NjEyMzM0Nzg.*_ga_XXZ0K5M795*czE3NjQyNTE3NjQkbzUkZzAkdDE3NjQyNTE3NjQkajYwJGwwJGg3Njg0OTU4NTQ. " target="_blank" rel="noopener noreferrer" className="Doehoje">Doe hoje</a>
      </div>

      <div id="sobre" className="Quem-somos">
        <div className="container-quem-somos">
          <div className="imagem-quem-somos">
            <img src="quemsomos.png" alt="pessoa entregando alimentos" />
          </div>
          <div className="texto-quem-somos">
            <h2>Quem somos nós?</h2>
            <p>
              Somos uma rede solidária dedicada a combater a fome e reduzir o desperdício de alimentos.
              Acreditamos que pequenas ações, quando unidas, têm o poder de transformar vidas.
              Por isso, conectamos pessoas, empresas e instituições dispostas a doar com quem mais precisa de ajuda.
            </p>
            <p>
              Nosso propósito é criar uma corrente de solidariedade que garanta o acesso à alimentação de forma justa e digna.
              Atuamos com transparência, empatia e compromisso social, fortalecendo laços entre comunidades e promovendo
              um futuro com mais igualdade e esperança.
            </p>
            <p>
              Mais do que doar alimentos, queremos espalhar amor, cuidado e oportunidade para todos.
              Juntos, podemos fazer a diferença — um prato cheio de solidariedade por vez.
            </p>
          </div>
        </div>
      </div>

      <div id='dados' className="dados-reais">
        <div className="titulo-dados">
          <h2>📊 DADOS REAIS</h2>
        </div>

        <div className="conteudo-dados">
          <div>
            <p><strong>Número de pessoas com fome</strong></p>
            <p>
              Em 2023, cerca de 733 milhões de pessoas enfrentaram fome no mundo. <br />
              Isso equivale a aproximadamente 1 em cada 11 pessoas globalmente e 1 em cada 5 na África. <br />
              No relatório mais recente (2024), estima-se que 673 milhões passaram fome, representando 8,4% da população mundial.
            </p>
          </div>

          <div>
            <p><strong>Insegurança alimentar moderada ou severa</strong></p>
            <p>
              Aproximadamente 2,3 bilhões de pessoas (cerca de 28% da população mundial) enfrentaram insegurança alimentar em 2023. <br />
              Dessas, cerca de 864 milhões sofreram insegurança severa — quando a pessoa chega a ficar sem comida por dias.=
            </p>
          </div>

          <div>
            <p><strong>Acesso econômico a uma dieta saudável</strong></p>
            <p>
              Mais de 3 bilhões de pessoas foram incapazes de pagar por uma dieta saudável em 2023. 
              Nos países de baixa renda, 71,5% da população não consegue arcar com uma alimentação adequada. 
            </p>
          </div>
        </div>

        <div className="mapa-fome">
          <img src="mapafome.png" alt="Mapa da fome no Brasil" />
          <p className="legenda">
            A fome é um dos maiores desafios sociais do Brasil e do mundo.
          </p>
        </div>
      </div>

      <div className='card3-doar'>
        <div className='card-img'>
          <img  className='img-card' src="lbv.png" alt="imagem" />
        </div>
        <div className='texto-card'>
          <h1>Doe alimentos agora</h1>
          <p>
            Através das doações, conectamos quem quer ajudar com quem mais precisa.
            Transforme sua solidariedade em alimento e ajude a escrever novas histórias de esperança.
          </p>
        </div>
        <a href="https://linktr.ee/lbvbrasil?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnPAn3MzuAc_zuS0ithGkJ29yVfYXFYyJjwsYXYuQhvCmTuy1FFmxs0J2XT84_aem_3N7Yr-SZg3qISiEGBwfk4Q" target="_blank" rel="noopener noreferrer" className="Doehoje">Doe hoje</a>
      </div>

      <p className="legenda">A desigualdade social é a fome disfarçada de estatística.</p>
     </main>
     <br/>
          <br/>


     <footer className="footer">
        <p>Semeando Esperança @ Todos os direitos reservados.</p>
    </footer>
    </section>
  );
}