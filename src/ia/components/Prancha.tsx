import { useMemo } from 'react';
import { CONTEXTOS, ESCALAS, NIVEIS, type CasoNumerado, type Contexto } from '../tipos';
import Nota from './Nota';

export type Filtro = { contexto: Contexto | 'todos'; funcao: string; conversar: boolean; ferramenta: string };

const POR_CELULA = 4;

export default function Prancha({
  casos,
  filtro,
  setFiltro,
  abrir,
  recente,
}: {
  casos: CasoNumerado[];
  filtro: Filtro;
  setFiltro: (f: Filtro) => void;
  abrir: (id: string) => void;
  recente: string | null;
}) {
  const funcoes = useMemo(() => [...new Set(casos.map((c) => c.funcao))].sort((a, b) => a.localeCompare(b, 'pt-BR')), [casos]);
  const visiveis = casos.filter(
    (c) =>
      (filtro.contexto === 'todos' || c.contexto === filtro.contexto) &&
      (!filtro.funcao || c.funcao === filtro.funcao) &&
      (!filtro.conversar || c.conversar) &&
      (!filtro.ferramenta || c.ferramentas.some((f) => f.nome === filtro.ferramenta)),
  );

  const celula = (nivel: string, escala: string) =>
    visiveis.filter((c) => c.nivel === nivel && c.escala === escala).sort((a, b) => b.item - a.item);

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar a prancha">
        <div className="segmentos segmentos-filtro">
          {[{ id: 'todos' as const, rotulo: 'Tudo' }, ...CONTEXTOS].map((o) => (
            <button
              key={o.id}
              className={filtro.contexto === o.id ? 'seg ativo' : 'seg'}
              aria-pressed={filtro.contexto === o.id}
              onClick={() => setFiltro({ ...filtro, contexto: o.id })}
            >
              {o.id !== 'todos' && <i className={`amostra amostra-${o.id}`} aria-hidden="true" />}
              {o.rotulo}
            </button>
          ))}
        </div>
        <label className="seletor">
          <span className="vh">Área</span>
          <select value={filtro.funcao} onChange={(e) => setFiltro({ ...filtro, funcao: e.target.value })}>
            <option value="">Todas as áreas</option>
            {funcoes.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={filtro.conversar} onChange={(e) => setFiltro({ ...filtro, conversar: e.target.checked })} />
          Só quem topa mostrar
        </label>
        {filtro.ferramenta && (
          <button className="seg ativo filtro-ferr" onClick={() => setFiltro({ ...filtro, ferramenta: '' })} aria-label={`Tirar o filtro ${filtro.ferramenta}`}>
            {filtro.ferramenta} <span aria-hidden="true">×</span>
          </button>
        )}
      </div>

      {casos.length === 0 && (
        <p className="aviso vazio-prancha">Prancha em branco. Falta o primeiro caso.</p>
      )}

      <div className="prancha">
        <div className="cota cota-v" aria-hidden="true">
          <span>Nível</span>
        </div>
        <div className="grade-prancha">
          {NIVEIS.map((n) => (
            <div className="faixa" key={n.id} role="group" aria-label={`${n.rotulo}: ${n.frase}`}>
              <div className="faixa-rotulo">
                <b>{n.rotulo}</b>
                <span>{n.frase}</span>
              </div>
              {ESCALAS.map((e) => {
                const lista = celula(n.id, e.id);
                const mostrados = lista.slice(0, POR_CELULA);
                const resto = lista.length - mostrados.length;
                return (
                  <div className={lista.length ? 'casa' : 'casa casa-vazia'} key={e.id} data-escala={e.rotulo}>
                    {mostrados.map((c) => (
                      <Nota key={c.id} caso={c} abrir={abrir} recente={c.id === recente} />
                    ))}
                    {resto > 0 && (
                      <button className="mais" onClick={() => document.getElementById('lista')?.scrollIntoView({ behavior: 'smooth' })}>
                        +{resto} {resto === 1 ? 'caso' : 'casos'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
          <div className="faixa faixa-escala" aria-hidden="true">
            <div className="faixa-rotulo" />
            {ESCALAS.map((e) => (
              <div key={e.id} className="escala-rotulo">
                {e.rotulo}
              </div>
            ))}
          </div>
        </div>
        <div className="cota cota-h" aria-hidden="true">
          <span>Escala: até onde chega</span>
        </div>
      </div>
    </>
  );
}
