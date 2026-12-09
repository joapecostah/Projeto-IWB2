import styles from './Sobre.module.css';

export default function Sobre({ aoAvancar }) {
  return (
    <section className={styles.secao}>
      <p className={styles.etiqueta}>TECNOLOGIA E APRENDIZAGEM</p>
      <h1>Inteligência artificial na escola</h1>
      <p>A IA já faz parte dos estudos de muita gente. Mas como podemos usar essa ferramenta para aprender?</p>
      <figure className={styles.figura}>
        <img src="/ia-estudos.svg" alt="Ilustração de um computador com as letras IA ao lado de um livro aberto" />
        <figcaption>Ilustração vetorial: ChatGPT/OpenAI, 2026. Disponibilizada sob <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.pt">CC0 1.0</a>.</figcaption>
      </figure>
      <h2>O que é IA generativa?</h2>
      <p>É um tipo de inteligência artificial que produz conteúdos, como textos e imagens, a partir de pedidos. Na escola, podemos pedir exemplos de uma matéria ou uma explicação diferente para uma dúvida.</p>
      <h2>Ajuda nos estudos, mas exige atenção</h2>
      <p>Uma resposta bem escrita pode ter erros ou informações inventadas. Por isso, precisamos conferir o conteúdo com o material da aula e fontes confiáveis. Copiar uma resposta sem entender também não ajuda a aprender.</p>
      <h2>Como usar com responsabilidade?</h2>
      <p>A UNESCO defende que o uso da IA na educação mantenha as pessoas no centro e proteja a privacidade. Para nós, isso significa usar a ferramenta como apoio, seguir as orientações do professor e evitar enviar dados pessoais.</p>
      <div className={styles.fonte}>
        <h2>Fonte da pesquisa</h2>
        <a href="https://www.unesco.org/pt/articles/guia-para-ia-generativa-na-educacao-e-na-pesquisa">UNESCO — Guia para a IA generativa na educação e na pesquisa</a>
        <p>Texto adaptado em linguagem simples. Consulta: 12/11/2026.</p>
      </div>
      <button onClick={aoAvancar}>Responder ao formulário</button>
    </section>
  );
}
