import { useEffect, useState } from 'react';
import { supabase, configurado, TEMA } from '../lib/supabase.js';
import Barra from './Barra.jsx';
import styles from './Resultados.module.css';

const OPCOES = ['Sempre', 'Às vezes', 'Raramente', 'Nunca'];

export default function Resultados() {
  const [respostas, setRespostas] = useState([]);
  const [status, setStatus] = useState('carregando');

  useEffect(() => {
    async function buscar() {
      if (!configurado) {
        setStatus('configuracao');
        return;
      }
      try {
        const { data, error } = await supabase
          .from('opinioes')
          .select('id, resposta_1, resposta_2, resposta_3')
          .eq('tema', TEMA)
          .order('criado_em', { ascending: false });
        if (error) {
          setStatus('erro');
          return;
        }
        setRespostas(data);
        setStatus('pronto');
      } catch {
        setStatus('erro');
      }
    }
    buscar();
  }, []);

  if (status === 'carregando') return <p role="status">Carregando resultados...</p>;
  if (status === 'configuracao') return <p>O banco ainda não foi configurado. Preencha o .env seguindo o README e reinicie o projeto.</p>;
  if (status === 'erro') return <p role="alert">Não foi possível carregar. Verifique sua conexão e abra a tela de resultados novamente.</p>;

  const total = respostas.length;
  if (total === 0) return <section><h1>Ainda não há respostas</h1><p>Responda ao formulário para começar a pesquisa da turma.</p></section>;

  // Soma as notas para depois dividir pela quantidade de respostas.
  let soma = 0;
  for (const resposta of respostas) {
    soma = soma + resposta.resposta_2;
  }
  const media = soma / total;
  const comentarios = respostas.filter((resposta) => resposta.resposta_3);

  return (
    <section>
      <h1>Resultados da turma</h1>
      <p>{total} {total === 1 ? 'resposta registrada' : 'respostas registradas'}.</p>
      <p className={styles.media}>Confiança média na IA: <strong>{media.toFixed(1).replace('.', ',')} / 5</strong></p>
      <h2>Frequência de uso nos trabalhos</h2>
      {OPCOES.map((opcao) => (
        <Barra key={opcao} rotulo={opcao} valor={respostas.filter((resposta) => resposta.resposta_1 === opcao).length} total={total} />
      ))}
      <h2>Relatos sobre respostas erradas</h2>
      {comentarios.length === 0 ? <p>Nenhum comentário foi enviado.</p> : (
        <ul className={styles.comentarios}>
          {comentarios.map((resposta) => <li key={resposta.id}>{resposta.resposta_3}</li>)}
        </ul>
      )}
      <p>Os resultados são carregados sempre que você abre esta tela.</p>
    </section>
  );
}
