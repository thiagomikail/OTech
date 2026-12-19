import { NIVEIS, type CasoNumerado } from '../tipos';
import Marca from './Marca';

/** O carimbo da folha (legenda ABNT): título, grupo, contagens e a data da conversa. */
export default function Carimbo({ casos }: { casos: CasoNumerado[] }) {
  const conta = (n: string) => casos.filter((c) => c.nivel === n).length;
  const topam = casos.filter((c) => c.conversar).length;
  return (
    <section className="carimbo carimbo-folha" aria-label="Carimbo da folha">
      <div className="cel cel-marca">
        <Marca estatica />
      </div>
      <div className="cel cel-larga cel-titulo">
        <span className="cel-rotulo">Título</span>
        <b>Como a turma usa IA</b>
      </div>
      <div className="cel">
        <span className="cel-rotulo">Grupo</span>
        <b>Ex-alunos Unifei · EUA</b>
      </div>
      <div className="cel">
        <span className="cel-rotulo">Casos</span>
        <b className="num">{casos.length}</b>
      </div>
      {NIVEIS.map((n) => (
        <div className="cel" key={n.id}>
          <span className="cel-rotulo">{n.rotulo}</span>
          <b className="num">{conta(n.id)}</b>
        </div>
      ))}
      <div className="cel">
        <span className="cel-rotulo">Topam mostrar</span>
        <b className="num">{topam}</b>
      </div>
      <div className="cel">
        <span className="cel-rotulo">Coleta fecha</span>
        <b>11 jan 2027</b>
      </div>
      <div className="cel">
        <span className="cel-rotulo">Revisão</span>
        <b>13 jan 2027</b>
      </div>
      <div className="cel">
        <span className="cel-rotulo">Folha</span>
        <b>1 / 2</b>
      </div>
    </section>
  );
}
