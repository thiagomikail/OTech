import { ESCALAS, NIVEIS, rotulo, type CasoNumerado, nomes } from '../tipos';

/** A lista de materiais da folha: todos os casos numa tabela, na ordem em que chegaram. */
export default function Lista({ casos, abrir }: { casos: CasoNumerado[]; abrir: (id: string) => void }) {
  return (
    <section className="lista" id="lista" aria-labelledby="lista-titulo">
      <h2 className="titulo-campo" id="lista-titulo">
        Lista de casos <span className="conta">{casos.length}</span>
      </h2>
      {casos.length === 0 ? (
        <p className="dica">Nenhum caso ainda.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead>
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Caso</th>
                <th scope="col">Nível</th>
                <th scope="col">Escala</th>
                <th scope="col">Área</th>
                <th scope="col">Ferramentas</th>
                <th scope="col">Quem</th>
              </tr>
            </thead>
            <tbody>
              {casos.map((c) => (
                <tr key={c.id}>
                  <td className="num">{c.item}</td>
                  <td>
                    <button className="link-linha" onClick={() => abrir(c.id)}>
                      <i className={`amostra amostra-${c.contexto}`} aria-hidden="true" />
                      {c.titulo}
                    </button>
                  </td>
                  <td>{NIVEIS.find((n) => n.id === c.nivel)?.rotulo}</td>
                  <td>{rotulo(ESCALAS, c.escala)}</td>
                  <td>{c.funcao}</td>
                  <td>{nomes(c.ferramentas) || '—'}</td>
                  <td>{c.nome || 'Anônimo'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
