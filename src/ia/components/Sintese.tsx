import { useState } from 'react';
import { Download, Presentation } from 'lucide-react';
import { gerarSintese } from '../api';
import { dataCurta, type CasoNumerado, type Sintese as TSintese } from '../tipos';

/** Folha 2: a síntese para a conversa de 13 jan 2027. Também é o que sai no PDF. */
export default function Sintese({
  sintese,
  casos,
  total,
  admin,
  aoGerar,
  abrir,
  apresentar,
}: {
  sintese: TSintese | null;
  casos: Map<string, CasoNumerado>;
  total: number;
  admin: boolean;
  aoGerar: (s: TSintese) => void;
  abrir: (id: string) => void;
  apresentar: () => void;
}) {
  const [gerando, setGerando] = useState(false);
  const [erro, setErro] = useState('');

  async function gerar() {
    setErro('');
    setGerando(true);
    try {
      aoGerar((await gerarSintese()).sintese);
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Falhou.');
    } finally {
      setGerando(false);
    }
  }

  function pdf() {
    document.body.dataset.imprimir = 'relatorio';
    window.addEventListener('afterprint', () => delete document.body.dataset.imprimir, { once: true });
    window.print();
  }

  const Ref = ({ id }: { id: string }) => {
    const c = casos.get(id);
    if (!c) return null;
    return (
      <button className="ref" onClick={() => abrir(id)} title={c.titulo}>
        <span className="balao">{c.item}</span>
        <span className="ref-titulo">{c.titulo}</span>
      </button>
    );
  };

  const totalMin = sintese?.pauta.reduce((s, p) => s + p.minutos, 0) ?? 0;

  return (
    <section className="folha folha-2 relatorio" aria-labelledby="sintese-titulo">
      <div className="folha-miolo folha-miolo-2">
        <header className="cabeca cabeca-2">
          <h2 id="sintese-titulo">
            Síntese para
            <br />
            13 jan 2027
          </h2>
          {sintese ? (
            <p className="sub">
              Gerada em {dataCurta(sintese.criado_em)} a partir de {sintese.total_casos} casos.
              {sintese.total_casos < total && ` Já ${total - sintese.total_casos === 1 ? 'há 1 caso novo' : `há ${total - sintese.total_casos} casos novos`} desde então.`}
            </p>
          ) : (
            <p className="sub">Sai em 11 jan 2027, quando a coleta fechar. Os temas que se repetem, os casos mais ousados, quem precisa se conhecer e a pauta dos 90 minutos.</p>
          )}
          <div className="acoes acoes-sintese nao-imprime">
            {sintese && (
              <>
                <button className="botao" onClick={apresentar}>
                  <Presentation size={20} strokeWidth={1.75} aria-hidden="true" /> Apresentar
                </button>
                <button className="botao botao-claro" onClick={pdf}>
                  <Download size={20} strokeWidth={1.75} aria-hidden="true" /> Baixar PDF
                </button>
              </>
            )}
            {admin && (
              <button className="botao botao-claro" onClick={gerar} disabled={gerando || total < 3}>
                {gerando ? 'Gerando… (até 1 min)' : sintese ? 'Gerar de novo' : 'Gerar síntese'}
              </button>
            )}
          </div>
          {erro && (
            <p className="aviso erro" role="alert">
              {erro}
            </p>
          )}
        </header>

        {sintese && (
          <div className="sintese">
            <p className="manchete">{sintese.manchete}</p>

            <div className="bloco bloco-temas">
              <h3 className="titulo-campo">Temas que se repetem</h3>
              <ol className="temas">
                {sintese.temas.map((t, i) => (
                  <li key={i}>
                    <h4>{t.titulo}</h4>
                    <p>{t.porque}</p>
                    <div className="refs">
                      {t.casos.map((id) => (
                        <Ref key={id} id={id} />
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {sintese.invent.length > 0 && (
              <div className="bloco">
                <h3 className="titulo-campo">Os mais ousados</h3>
                <ul className="pares">
                  {sintese.invent.map((v) => (
                    <li key={v.caso}>
                      <Ref id={v.caso} />
                      <p>{v.porque}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {sintese.duplas.length > 0 && (
              <div className="bloco">
                <h3 className="titulo-campo">Quem precisa se conhecer</h3>
                <ul className="pares">
                  {sintese.duplas.map((d, i) => (
                    <li key={i}>
                      <div className="dupla">
                        <Ref id={d.a} />
                        <i className="cota-dupla" aria-hidden="true" />
                        <Ref id={d.b} />
                      </div>
                      <p>{d.porque}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bloco">
              <h3 className="titulo-campo">Perguntas em aberto</h3>
              <ol className="perguntas">
                {sintese.perguntas.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ol>
            </div>

            <div className="bloco">
              <h3 className="titulo-campo">Pauta · {totalMin} min</h3>
              <table className="pauta">
                <thead>
                  <tr>
                    <th scope="col">Min</th>
                    <th scope="col">Bloco</th>
                    <th scope="col">Detalhe</th>
                  </tr>
                </thead>
                <tbody>
                  {sintese.pauta.map((p, i) => (
                    <tr key={i}>
                      <td className="num">{p.minutos}</td>
                      <td>{p.bloco}</td>
                      <td>{p.detalhe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="carimbo carimbo-folha carimbo-2" aria-label="Carimbo da folha 2">
          <div className="cel cel-larga cel-titulo">
            <span className="cel-rotulo">Título</span>
            <b>Síntese da turma</b>
          </div>
          <div className="cel">
            <span className="cel-rotulo">Casos</span>
            <b className="num">{sintese?.total_casos ?? total}</b>
          </div>
          <div className="cel">
            <span className="cel-rotulo">Gerada por</span>
            <b>Gemini, a partir dos casos</b>
          </div>
          <div className="cel">
            <span className="cel-rotulo">Folha</span>
            <b>2 / 2</b>
          </div>
        </div>
      </div>
    </section>
  );
}
