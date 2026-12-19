import { useMemo } from 'react';
import { TIPOS, rotulo, type CasoNumerado, type TipoFerramenta } from '../tipos';

type Linha = { chave: string; rotulo: string; sub?: string; casos: CasoNumerado[]; dica: string };

const itens = (cs: CasoNumerado[]) => {
  const n = cs.map((c) => c.item).sort((a, b) => a - b);
  return `${n.length === 1 ? 'Item' : 'Itens'} ${n.join(', ')}`;
};

/** Quadro 2: what the group uses. Built from the tools each case lists; one case counts once per bar. */
export default function Ferramentas({
  casos,
  ativa,
  escolher,
}: {
  casos: CasoNumerado[];
  ativa: string;
  escolher: (nome: string) => void;
}) {
  const q = useMemo(() => {
    const porNome = new Map<string, { fabricante: string; tipo: TipoFerramenta; casos: CasoNumerado[]; modelos: Set<string> }>();
    const porFab = new Map<string, Set<CasoNumerado>>();
    const porTipo = new Map<TipoFerramenta, Set<CasoNumerado>>();
    const porModelo = new Map<string, { ferramenta: string; casos: CasoNumerado[] }>();
    for (const c of casos) {
      for (const f of c.ferramentas) {
        const t = porNome.get(f.nome) ?? { fabricante: f.fabricante, tipo: f.tipo, casos: [], modelos: new Set() };
        if (!t.casos.includes(c)) t.casos.push(c);
        if (f.modelo) t.modelos.add(f.modelo);
        porNome.set(f.nome, t);
        porFab.set(f.fabricante, (porFab.get(f.fabricante) ?? new Set()).add(c));
        porTipo.set(f.tipo, (porTipo.get(f.tipo) ?? new Set()).add(c));
        if (f.modelo) {
          const m = porModelo.get(f.modelo) ?? { ferramenta: f.nome, casos: [] };
          if (!m.casos.includes(c)) m.casos.push(c);
          porModelo.set(f.modelo, m);
        }
      }
    }
    const ordem = (a: Linha, b: Linha) => b.casos.length - a.casos.length || a.rotulo.localeCompare(b.rotulo, 'pt-BR');
    const ferramentas: Linha[] = [...porNome].map(([nome, t]) => ({
      chave: nome,
      rotulo: nome,
      sub: t.fabricante !== nome ? t.fabricante : undefined,
      casos: t.casos,
      dica: `${itens(t.casos)}${t.modelos.size ? ` · ${[...t.modelos].join(', ')}` : ''}`,
    }));
    const fabricantes: Linha[] = [...porFab].map(([fab, s]) => ({ chave: fab, rotulo: fab, casos: [...s], dica: itens([...s]) }));
    const tipos: Linha[] = [...porTipo].map(([t, s]) => ({ chave: t, rotulo: rotulo(TIPOS, t), casos: [...s], dica: itens([...s]) }));
    const modelos = [...porModelo].map(([modelo, m]) => ({ modelo, ...m })).sort((a, b) => b.casos.length - a.casos.length || a.modelo.localeCompare(b.modelo));
    return {
      ferramentas: ferramentas.sort(ordem),
      fabricantes: fabricantes.sort(ordem),
      tipos: tipos.sort(ordem),
      modelos,
      comFerramenta: casos.filter((c) => c.ferramentas.length).length,
      comModelo: casos.filter((c) => c.ferramentas.some((f) => f.modelo)).length,
    };
  }, [casos]);

  const lider = q.ferramentas[0];

  return (
    <section className="quadro-ferr" id="ferramentas" aria-labelledby="ferr-titulo">
      <h2 className="titulo-campo" id="ferr-titulo">
        Ferramentas
        <span className="conta">Quadro 2</span>
      </h2>

      {q.ferramentas.length === 0 ? (
        <p className="aviso">Nenhuma ferramenta ainda. Cada caso novo entra aqui.</p>
      ) : (
        <>
          <div className="carimbo ferr-numeros">
            <div className="cel">
              <span className="cel-rotulo">Ferramentas</span>
              <b className="num">{q.ferramentas.length}</b>
            </div>
            <div className="cel">
              <span className="cel-rotulo">Fabricantes</span>
              <b className="num">{q.fabricantes.length}</b>
            </div>
            <div className="cel">
              <span className="cel-rotulo">Citam o modelo</span>
              <b className="num">
                {q.comModelo} <small>de {q.comFerramenta}</small>
              </b>
            </div>
            <div className="cel">
              <span className="cel-rotulo">A mais citada</span>
              <b>{lider.rotulo}</b>
            </div>
          </div>

          <div className="ferr-grade">
            <div className="ferr-bloco ferr-ranking">
              <h3>Mais usadas</h3>
              <Barras linhas={q.ferramentas} ativa={ativa} escolher={escolher} />
              <p className="dica">Toque numa ferramenta para ver só os casos dela.</p>
            </div>
            <div className="ferr-bloco">
              <h3>Fabricantes</h3>
              <Barras linhas={q.fabricantes} />
            </div>
            <div className="ferr-bloco">
              <h3>Tipo</h3>
              <Barras linhas={q.tipos} />
            </div>
            <div className="ferr-bloco ferr-modelos">
              <h3>Modelos citados</h3>
              {q.modelos.length === 0 ? (
                <p className="dica">Ninguém disse o modelo ainda.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Modelo</th>
                      <th scope="col">Em</th>
                      <th scope="col">Casos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {q.modelos.map((m) => (
                      <tr key={m.modelo}>
                        <td>{m.modelo}</td>
                        <td>{m.ferramenta}</td>
                        <td className="num">{m.casos.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

function Barras({ linhas, ativa, escolher }: { linhas: Linha[]; ativa?: string; escolher?: (chave: string) => void }) {
  const max = Math.max(1, ...linhas.map((l) => l.casos.length));
  return (
    <ol className="barras">
      {linhas.map((l) => {
        const n = l.casos.length;
        const corpo = (
          <>
            <span className="barra-nome">
              {l.rotulo}
              {l.sub && <small>{l.sub}</small>}
            </span>
            <span className="barra-trilho" aria-hidden="true">
              <i style={{ width: `${(n / max) * 100}%` }} />
            </span>
            <span className="barra-valor num">{n}</span>
            <span className="barra-dica" role="tooltip">
              {l.dica}
            </span>
          </>
        );
        return (
          <li key={l.chave}>
            {escolher ? (
              <button
                type="button"
                className={ativa === l.chave ? 'barra ativa' : 'barra'}
                aria-pressed={ativa === l.chave}
                aria-label={`${l.rotulo}: ${n} ${n === 1 ? 'caso' : 'casos'}. ${l.dica}`}
                onClick={() => escolher(l.chave)}
              >
                {corpo}
              </button>
            ) : (
              <div className="barra" tabIndex={0} aria-label={`${l.rotulo}: ${n} ${n === 1 ? 'caso' : 'casos'}. ${l.dica}`}>
                {corpo}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
