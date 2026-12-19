import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import Marca from './Marca';
import { ChevronLeft, ChevronRight, Printer, X } from 'lucide-react';
import { ESCALAS, NIVEIS, dataCurta, type CasoNumerado, type Sintese } from '../tipos';

type Slide = { titulo: string; corpo: ReactNode };

/** Os slides da conversa: cada slide é uma folha 16:9 com margem, zonas e carimbo. Imprime como PDF paisagem. */
export default function Slides({ sintese, casos, porId, fechar }: { sintese: Sintese; casos: CasoNumerado[]; porId: Map<string, CasoNumerado>; fechar: () => void }) {
  const [i, setI] = useState(0);

  const ref = (id: string) => {
    const c = porId.get(id);
    return c ? (
      <span className="s-ref" key={id}>
        <span className="balao">{c.item}</span>
        {c.titulo}
      </span>
    ) : null;
  };

  const ferramentas = useMemo(() => {
    const m = new Map<string, { nome: string; fabricante: string; n: number; modelos: string[] }>();
    for (const c of casos)
      for (const f of c.ferramentas) {
        const t = m.get(f.nome) ?? { nome: f.nome, fabricante: f.fabricante, n: 0, modelos: [] };
        t.n++;
        if (f.modelo && !t.modelos.includes(f.modelo)) t.modelos.push(f.modelo);
        m.set(f.nome, t);
      }
    return [...m.values()].sort((a, b) => b.n - a.n || a.nome.localeCompare(b.nome, 'pt-BR'));
  }, [casos]);

  const lista: Slide[] = useMemo(() => {
    const conta = (n: string, e?: string) => casos.filter((c) => c.nivel === n && (!e || c.escala === e)).length;
    const s: Slide[] = [
      {
        titulo: 'Como a turma usa IA',
        corpo: (
          <div className="s-capa">
            <Marca estatica />
            <p className="s-grande">Como a turma usa IA</p>
            <p className="s-sub">Ex-alunos da Unifei nos EUA · conversa de 13 jan 2027 · {sintese.total_casos} casos</p>
          </div>
        ),
      },
      {
        titulo: 'O retrato',
        corpo: (
          <div className="s-retrato">
            <p className="s-manchete">{sintese.manchete}</p>
            <table className="s-matriz">
              <thead>
                <tr>
                  <th />
                  {ESCALAS.map((e) => (
                    <th key={e.id} scope="col">
                      {e.rotulo}
                    </th>
                  ))}
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                {NIVEIS.map((n) => (
                  <tr key={n.id}>
                    <th scope="row">{n.rotulo}</th>
                    {ESCALAS.map((e) => {
                      const v = conta(n.id, e.id);
                      return (
                        <td key={e.id} className={v ? 'num cheio' : 'num'} style={{ ['--peso' as string]: Math.min(1, v / 6) }}>
                          {v || '·'}
                        </td>
                      );
                    })}
                    <td className="num total">{conta(n.id)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ),
      },
      ...(ferramentas.length
        ? [
            {
              titulo: 'As ferramentas',
              corpo: (
                <div className="s-ferr">
                  <p className="s-manchete">
                    {ferramentas[0].nome} lidera, com {ferramentas[0].n} {ferramentas[0].n === 1 ? 'caso' : 'casos'}. São {ferramentas.length}{' '}
                    {ferramentas.length === 1 ? 'ferramenta' : 'ferramentas'} ao todo.
                  </p>
                  <table className="s-pauta">
                    <tbody>
                      {ferramentas.slice(0, 5).map((f) => (
                        <tr key={f.nome}>
                          <td>
                            <b>{f.nome}</b>
                          </td>
                          <td>{f.fabricante}</td>
                          <td>{f.modelos.join(', ') || '—'}</td>
                          <td className="num">{f.n}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            },
          ]
        : []),
      ...sintese.temas.map((t, k) => ({
        titulo: `Tema ${k + 1}`,
        corpo: (
          <div className="s-tema">
            <p className="s-grande s-grande-2">{t.titulo}</p>
            <p className="s-texto">{t.porque}</p>
            <div className="s-refs">{t.casos.slice(0, 6).map(ref)}</div>
          </div>
        ),
      })),
    ];
    if (sintese.invent.length)
      s.push({
        titulo: 'Os mais ousados',
        corpo: (
          <ul className="s-pares">
            {sintese.invent.map((v) => (
              <li key={v.caso}>
                {ref(v.caso)}
                <p>{v.porque}</p>
              </li>
            ))}
          </ul>
        ),
      });
    if (sintese.duplas.length)
      s.push({
        titulo: 'Quem precisa se conhecer',
        corpo: (
          <ul className="s-pares">
            {sintese.duplas.map((d, k) => (
              <li key={k}>
                <div className="s-dupla">
                  {ref(d.a)}
                  <i className="cota-dupla" aria-hidden="true" />
                  {ref(d.b)}
                </div>
                <p>{d.porque}</p>
              </li>
            ))}
          </ul>
        ),
      });
    s.push({
      titulo: 'Perguntas em aberto',
      corpo: (
        <ol className="s-perguntas">
          {sintese.perguntas.map((p, k) => (
            <li key={k}>{p}</li>
          ))}
        </ol>
      ),
    });
    s.push({
      titulo: `Pauta · ${sintese.pauta.reduce((a, p) => a + p.minutos, 0)} min`,
      corpo: (
        <table className="s-pauta">
          <tbody>
            {sintese.pauta.map((p, k) => (
              <tr key={k}>
                <td className="num">{p.minutos}′</td>
                <th scope="row">{p.bloco}</th>
                <td>{p.detalhe}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    });
    return s;
  }, [sintese, casos, porId, ferramentas]);

  const ir = useCallback((d: number) => setI((x) => Math.max(0, Math.min(lista.length - 1, x + d))), [lista.length]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fechar();
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') ir(1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') ir(-1);
    };
    window.addEventListener('keydown', tecla);
    document.body.classList.add('com-slides');
    return () => {
      window.removeEventListener('keydown', tecla);
      document.body.classList.remove('com-slides');
    };
  }, [fechar, ir]);

  function imprimir() {
    document.body.dataset.imprimir = 'slides';
    window.addEventListener('afterprint', () => delete document.body.dataset.imprimir, { once: true });
    window.print();
  }

  return (
    <div className="slides" role="dialog" aria-modal="true" aria-label="Apresentação da síntese">
      <div className="slides-palco">
        {lista.map((s, k) => (
          <section key={k} className={k === i ? 'slide ativo' : 'slide'} aria-hidden={k !== i} aria-label={`Slide ${k + 1} de ${lista.length}: ${s.titulo}`}>
            <div className="slide-zonas" aria-hidden="true">
              {'ABCDEF'.split('').map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
            {k > 0 && <h2 className="slide-titulo">{s.titulo}</h2>}
            <div className="slide-corpo">{s.corpo}</div>
            <div className="slide-carimbo">
              <span>Como a turma usa IA</span>
              <span>Unifei · EUA</span>
              <span>{dataCurta(sintese.criado_em)}</span>
              <span>
                Folha {k + 1} / {lista.length}
              </span>
            </div>
          </section>
        ))}
      </div>
      <nav className="slides-controles nao-imprime" aria-label="Controles da apresentação">
        <button onClick={() => ir(-1)} disabled={i === 0} aria-label="Slide anterior">
          <ChevronLeft size={26} strokeWidth={1.75} />
        </button>
        <span className="num">
          {i + 1} / {lista.length}
        </span>
        <button onClick={() => ir(1)} disabled={i === lista.length - 1} aria-label="Próximo slide">
          <ChevronRight size={26} strokeWidth={1.75} />
        </button>
        <button onClick={imprimir} aria-label="Baixar slides em PDF">
          <Printer size={22} strokeWidth={1.75} />
          <span>PDF dos slides</span>
        </button>
        <button onClick={fechar} aria-label="Fechar apresentação">
          <X size={24} strokeWidth={1.75} />
        </button>
      </nav>
    </div>
  );
}
