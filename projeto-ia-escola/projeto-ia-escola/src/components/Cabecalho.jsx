import styles from './Cabecalho.module.css';

export default function Cabecalho({ telaAtual, aoTrocarTela }) {
  return (
    <header className={styles.cabecalho}>
      <div className={styles.interno}>
        <p className={styles.nome}>IA na escola</p>
        <nav aria-label="Menu principal" className={styles.menu}>
          <button className={telaAtual === 'sobre' ? styles.ativo : ''} onClick={() => aoTrocarTela('sobre')}>Sobre</button>
          <button className={telaAtual === 'formulario' ? styles.ativo : ''} onClick={() => aoTrocarTela('formulario')}>Formulário</button>
          <button className={telaAtual === 'resultados' ? styles.ativo : ''} onClick={() => aoTrocarTela('resultados')}>Resultados</button>
        </nav>
      </div>
    </header>
  );
}
