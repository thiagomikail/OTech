/** The other tools published on the same site, as a quiet "related drawings" line. */
const OUTRAS = [
  { href: '/fmea/', nome: 'FMEA', o: 'falhas e prioridade de ação' },
  { href: '/petri/', nome: 'PetriPLC', o: 'da máquina ao código de CLP' },
  { href: '/yield/', nome: 'Yield', o: 'rendimento de linha' },
  { href: '/mercado/', nome: 'Mercado', o: 'ideias da semana contra o S&P 500' },
];

export default function Outras() {
  return (
    <nav className="outras" aria-label="Outras ferramentas do OT Workbench">
      <span className="outras-rotulo">Outras ferramentas</span>
      <ul>
        {OUTRAS.map((f) => (
          <li key={f.href}>
            <a href={f.href} title={f.o}>
              {f.nome}
            </a>
          </li>
        ))}
        <li>
          <a href="/" className="outras-todas">
            Todas ↗
          </a>
        </li>
      </ul>
    </nav>
  );
}
