import { useState, type FormEvent } from 'react';
import { guardarCodigo } from '../api';
import Marca from './Marca';

export default function Portao({ erro, entrar }: { erro?: string; entrar: () => void }) {
  const [codigo, setCodigo] = useState('');

  function enviar(e: FormEvent) {
    e.preventDefault();
    if (!codigo.trim()) return;
    guardarCodigo(codigo);
    entrar();
  }

  return (
    <div className="mesa mesa-portao">
      <form className="folha portao" onSubmit={enviar}>
        <figure className="detalhe-a">
            <Marca entrada linhas />
            <figcaption>
              <b>
                <span className="balao-det">A</span>Unifei · Itajubá
              </b>
              <span>Fundada em 23 nov 1913.</span>
              <span>Feito por ex-alunos. Sem vínculo oficial com a universidade.</span>
            </figcaption>
          </figure>
        <h1>IA pra quem tem mais atos que palavras</h1>
        <p className="sub">Só para a turma da Unifei nos EUA. O código está na mensagem do grupo.</p>
        <div className="carimbo carimbo-portao">
          <label className="cel cel-larga">
            <span className="cel-rotulo">Código do grupo</span>
            <input
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="itajuba-…"
              aria-invalid={!!erro}
              aria-describedby={erro ? 'erro-portao' : undefined}
            />
          </label>
          <div className="cel">
            <span className="cel-rotulo">Grupo</span>
            <b>Unifei · EUA</b>
          </div>
          <div className="cel">
            <span className="cel-rotulo">Revisão</span>
            <b>13 jan 2027</b>
          </div>
        </div>
        {erro && (
          <p className="aviso erro" id="erro-portao" role="alert">
            {erro}
          </p>
        )}
        <button className="botao" type="submit" disabled={!codigo.trim()}>
          Entrar
        </button>
      </form>
    </div>
  );
}
