import styles from './Barra.module.css';

// O mesmo componente é usado para cada opção da pesquisa.
export default function Barra({ rotulo, valor, total }) {
  const porcentagem = total > 0 ? Math.round(valor / total * 100) : 0;
  return (
    <div className={styles.linha}>
      <p>{rotulo}: <strong>{valor}</strong> ({porcentagem}%)</p>
      <div className={styles.trilho} aria-hidden="true">
        <div className={styles.preenchimento} style={{ width: `${porcentagem}%` }} />
      </div>
    </div>
  );
}
