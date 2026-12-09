import { useState } from 'react';
import Cabecalho from './components/Cabecalho.jsx';
import Sobre from './components/Sobre.jsx';
import Formulario from './components/Formulario.jsx';
import Resultados from './components/Resultados.jsx';
import Rodape from './components/Rodape.jsx';
import styles from './App.module.css';

export default function App() {
  const [tela, setTela] = useState('sobre');

  return (
    <div className={styles.pagina}>
      <Cabecalho telaAtual={tela} aoTrocarTela={setTela} />
      <main className={styles.conteudo}>
        {tela === 'sobre' && <Sobre aoAvancar={() => setTela('formulario')} />}
        {tela === 'formulario' && <Formulario aoTerminar={() => setTela('resultados')} />}
        {tela === 'resultados' && <Resultados />}
      </main>
      <Rodape />
    </div>
  );
}
