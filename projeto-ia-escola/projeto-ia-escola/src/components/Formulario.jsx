import { useState } from 'react';
import { supabase, configurado, TEMA } from '../lib/supabase.js';
import styles from './Formulario.module.css';

const OPCOES = ['Sempre', 'Às vezes', 'Raramente', 'Nunca'];
const NOTAS = [1, 2, 3, 4, 5];

export default function Formulario({ aoTerminar }) {
  const [frequencia, setFrequencia] = useState('');
  const [confianca, setConfianca] = useState(0);
  const [comentario, setComentario] = useState('');
  const [status, setStatus] = useState('parado');
  const podeEnviar = frequencia !== '' && confianca !== 0;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!podeEnviar || status === 'enviando' || !configurado) return;
    setStatus('enviando');

    try {
      const { error } = await supabase.from('opinioes').insert({
        tema: TEMA,
        resposta_1: frequencia,
        resposta_2: confianca,
        resposta_3: comentario.trim() === '' ? null : comentario.trim(),
      });
      if (error) {
        setStatus('erro');
        return;
      }
      setStatus('enviado');
    } catch {
      setStatus('erro');
    }
  }

  if (!configurado) {
    return <section><h1>Formulário</h1><p>O banco ainda não foi configurado. Siga o README para preencher o arquivo .env e reinicie o projeto.</p></section>;
  }

  if (status === 'enviado') {
    return (
      <section>
        <h1>Obrigado pela participação!</h1>
        <p role="status">Resposta enviada e registrada com sucesso.</p>
        <button onClick={aoTerminar}>Ver resultados</button>
      </section>
    );
  }

  return (
    <section>
      <h1>Sua opinião sobre IA</h1>
      <p>O formulário é anônimo. Os comentários serão públicos: não escreva nomes ou outros dados pessoais.</p>
      <form onSubmit={handleSubmit} className={styles.formulario}>
        <fieldset disabled={status === 'enviando'}>
          <legend>1. Com que frequência você usa IA nos trabalhos da escola?</legend>
          {OPCOES.map((opcao) => (
            <label key={opcao} className={styles.opcao}>
              <input type="radio" name="frequencia" value={opcao} checked={frequencia === opcao} onChange={(e) => setFrequencia(e.target.value)} required />
              {opcao}
            </label>
          ))}
        </fieldset>
        <fieldset disabled={status === 'enviando'}>
          <legend>2. De 1 a 5, quanto você confia nas respostas que a IA te dá?</legend>
          <div className={styles.notas}>
            {NOTAS.map((nota) => (
              <label key={nota} className={styles.opcao}>
                <input type="radio" name="confianca" value={nota} checked={confianca === nota} onChange={(e) => setConfianca(Number(e.target.value))} required />
                {nota}
              </label>
            ))}
          </div>
          <p>1 = confio muito pouco | 5 = confio muito</p>
        </fieldset>
        <label htmlFor="comentario">3. Em que momento a IA já te deu uma resposta errada — e como você percebeu? (opcional)</label>
        <textarea id="comentario" rows={4} maxLength={500} value={comentario} onChange={(e) => setComentario(e.target.value)} disabled={status === 'enviando'} />
        <p>Até 500 caracteres.</p>
        <button type="submit" disabled={!podeEnviar || status === 'enviando'}>
          {status === 'enviando' ? 'Enviando...' : 'Enviar resposta'}
        </button>
        {status === 'enviando' && <p role="status">Aguarde, estamos enviando sua resposta.</p>}
        {status === 'erro' && <p role="alert" className={styles.erro}>Não foi possível enviar. Confira a conexão e tente novamente.</p>}
        {!podeEnviar && <p>Responda às perguntas 1 e 2 para liberar o envio.</p>}
      </form>
    </section>
  );
}
