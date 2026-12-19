import { useCallback, useEffect, useMemo, useState } from 'react';
import { capturarCredenciais, codigoSalvo, ehAdmin, ErroApi, esquecerCodigo, listar } from './api';
import { numerar, type Caso, type CasoNumerado, type Sintese as TSintese } from './tipos';
import Portao from './components/Portao';
import NovoCaso from './components/NovoCaso';
import Prancha, { type Filtro } from './components/Prancha';
import Detalhe from './components/Detalhe';
import Lista from './components/Lista';
import Revisoes from './components/Revisoes';
import Carimbo from './components/Carimbo';
import Sintese from './components/Sintese';
import Slides from './components/Slides';
import Marca from './components/Marca';
import Ferramentas from './components/Ferramentas';
import Outras from './components/Outras';

capturarCredenciais();

type Estado = { fase: 'portao'; erro?: string } | { fase: 'carregando' } | { fase: 'pronto' } | { fase: 'falha'; erro: string };

export default function App() {
  const [estado, setEstado] = useState<Estado>(codigoSalvo() ? { fase: 'carregando' } : { fase: 'portao' });
  const [casos, setCasos] = useState<Caso[]>([]);
  const [sintese, setSintese] = useState<TSintese | null>(null);
  const [aberto, setAberto] = useState<string | null>(null);
  const [recente, setRecente] = useState<string | null>(null);
  const [filtro, setFiltro] = useState<Filtro>({ contexto: 'todos', funcao: '', conversar: false, ferramenta: '' });
  const [slides, setSlides] = useState(false);
  const [golpes, setGolpes] = useState(0);

  const carregar = useCallback(async () => {
    setEstado({ fase: 'carregando' });
    try {
      const r = await listar();
      setCasos(r.casos);
      setSintese(r.sintese);
      setEstado({ fase: 'pronto' });
    } catch (e) {
      if (e instanceof ErroApi && e.status === 401) {
        esquecerCodigo();
        setEstado({ fase: 'portao', erro: 'Código errado. Confira na mensagem do grupo.' });
      } else setEstado({ fase: 'falha', erro: e instanceof Error ? e.message : 'Falhou.' });
    }
  }, []);

  useEffect(() => {
    if (estado.fase === 'carregando') void carregar();
    // só na montagem e depois do portão
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const numerados = useMemo(() => numerar(casos), [casos]);
  const porId = useMemo(() => new Map(numerados.map((c) => [c.id, c])), [numerados]);
  const casoAberto = aberto ? porId.get(aberto) ?? null : null;

  function pregado(c: Caso) {
    setCasos((lista) => [c, ...lista]);
    setRecente(c.id);
    setGolpes((g) => g + 1);
    window.setTimeout(() => setRecente((r) => (r === c.id ? null : r)), 9000);
    window.setTimeout(() => document.getElementById(`nota-${c.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' }), 120);
  }

  if (estado.fase === 'portao') return <Portao erro={estado.erro} entrar={carregar} />;

  return (
    <div className="mesa">
      <main className="folha" aria-busy={estado.fase === 'carregando'}>
        <Zonas />
        <div className="folha-miolo">
          <div className="coluna coluna-esq">
          <header className="cabeca">
            <figure className="detalhe-a">
            <Marca entrada linhas golpes={golpes} />
            <figcaption>
              <b>
                <span className="balao-det">A</span>Unifei · Itajubá
              </b>
              <span>Fundada em 23 nov 1913.</span>
              <span>Feito por ex-alunos. Sem vínculo oficial com a universidade.</span>
            </figcaption>
          </figure>
            <h1>IA pra quem tem mais atos que palavras</h1>
          </header>

          <NovoCaso aoPregar={pregado} />
          </div>

          <div className="coluna coluna-dir">
          <Outras />
          <Revisoes casos={numerados} abrir={setAberto} />

          <section className="area-prancha" aria-label="Prancha: casos por nível e escala">
            {estado.fase === 'carregando' && <p className="aviso">Abrindo a prancha…</p>}
            {estado.fase === 'falha' && (
              <p className="aviso erro">
                {estado.erro}{' '}
                <button className="link" onClick={carregar}>
                  Tentar de novo
                </button>
              </p>
            )}
            {estado.fase === 'pronto' && (
              <Prancha casos={numerados} filtro={filtro} setFiltro={setFiltro} abrir={setAberto} recente={recente} />
            )}
          </section>
          </div>

          <Ferramentas
            casos={numerados}
            ativa={filtro.ferramenta}
            escolher={(nome) => {
              setFiltro((f) => ({ ...f, ferramenta: f.ferramenta === nome ? '' : nome }));
              document.querySelector('.area-prancha')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          />

          <Lista casos={numerados} abrir={setAberto} />
          <Carimbo casos={numerados} />
        </div>
      </main>

      <Sintese
        sintese={sintese}
        casos={porId}
        total={numerados.length}
        admin={ehAdmin()}
        aoGerar={setSintese}
        abrir={setAberto}
        apresentar={() => setSlides(true)}
      />

      <footer className="rodape">
        Feito por um ex-aluno, para a turma. Os casos ficam visíveis só para quem tem o código do grupo. Nada de IP, e-mail ou cookie de rastreio.
      </footer>

      {casoAberto && <Detalhe caso={casoAberto} fechar={() => setAberto(null)} />}
      {slides && sintese && <Slides sintese={sintese} casos={numerados} porId={porId} fechar={() => setSlides(false)} />}
    </div>
  );
}

/** As coordenadas de zona da folha (A–H em cima, 1–6 ao lado), como numa folha de desenho. */
function Zonas() {
  return (
    <div className="zonas" aria-hidden="true">
      <div className="zonas-topo">
        {'ABCDEFGH'.split('').map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
      <div className="zonas-lado">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </div>
  );
}

export type { CasoNumerado };
