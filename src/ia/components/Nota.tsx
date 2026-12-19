import { inclinacao, type CasoNumerado } from '../tipos';

/** A nuvem de revisão: arcos em volta de um retângulo (coordenadas 0–100), no sentido horário. */
const NUVEM = (() => {
  const [x0, y0, x1, y1, n] = [4, 4, 96, 96, 5];
  const cantos = [
    [x0, y0],
    [x1, y0],
    [x1, y1],
    [x0, y1],
    [x0, y0],
  ];
  let d = `M${x0} ${y0}`;
  for (let k = 0; k < 4; k++) {
    const [ax, ay] = cantos[k];
    const [bx, by] = cantos[k + 1];
    for (let i = 1; i <= n; i++) {
      const x = ax + ((bx - ax) * i) / n;
      const y = ay + ((by - ay) * i) / n;
      const r = Math.hypot(bx - ax, by - ay) / n / 1.7;
      d += ` A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return d + ' Z';
})();

/** Um caso na prancha: nota adesiva presa com fita crepe, com o número de item num balão. */
export default function Nota({ caso, abrir, recente }: { caso: CasoNumerado; abrir: (id: string) => void; recente: boolean }) {
  return (
    <button
      id={`nota-${caso.id}`}
      className={`nota nota-${caso.contexto}${recente ? ' nota-recente' : ''}`}
      style={{ ['--inclina' as string]: `${inclinacao(caso.id)}deg` }}
      onClick={() => abrir(caso.id)}
      aria-label={`Item ${caso.item}: ${caso.titulo}. ${caso.funcao}. Abrir detalhe.`}
    >
      <i className="fita" aria-hidden="true" />
      <span className="balao" aria-hidden="true">
        {caso.item}
      </span>
      <span className="nota-area">
        {caso.funcao}
        {caso.conversar && <i className="topa" title="Topa mostrar" />}
      </span>
      <span className="nota-titulo">{caso.titulo}</span>
      {recente && (
        <svg className="nuvem" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={NUVEM} pathLength={1} />
        </svg>
      )}
      {recente && (
        <span className="delta" aria-hidden="true">
          {caso.item}
        </span>
      )}
    </button>
  );
}
