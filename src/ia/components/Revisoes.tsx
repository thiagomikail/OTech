import { NIVEIS, dataCurta, type CasoNumerado } from '../tipos';

/** A tabela de revisões da folha: os últimos casos que entraram. */
export default function Revisoes({ casos, abrir }: { casos: CasoNumerado[]; abrir: (id: string) => void }) {
  const ultimos = [...casos].sort((a, b) => b.item - a.item).slice(0, 4);
  return (
    <section className="revisoes" aria-labelledby="rev-titulo">
      <table>
        <caption id="rev-titulo">Revisões</caption>
        <thead>
          <tr>
            <th scope="col">Rev</th>
            <th scope="col">Descrição</th>
            <th scope="col">Data</th>
          </tr>
        </thead>
        <tbody>
          {ultimos.length === 0 && (
            <tr>
              <td className="num">0</td>
              <td>Folha aberta. Nenhum caso ainda.</td>
              <td>—</td>
            </tr>
          )}
          {ultimos.map((c) => (
            <tr key={c.id}>
              <td className="num">
                <span className="delta-pequeno">{c.item}</span>
              </td>
              <td>
                <button className="link-linha" onClick={() => abrir(c.id)}>
                  {NIVEIS.find((n) => n.id === c.nivel)?.rotulo} · {c.funcao}: {c.titulo}
                </button>
              </td>
              <td className="data">{dataCurta(c.criado_em)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
