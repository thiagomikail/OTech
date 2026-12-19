import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CONTEXTOS, ESCALAS, MATURIDADES, NIVEIS, dataCurta, rotulo, type CasoNumerado, nomes } from '../tipos';

/** "Detalhe" de um caso, como a vista ampliada de uma peça: painel lateral, sem bloquear a prancha. */
export default function Detalhe({ caso, fechar }: { caso: CasoNumerado; fechar: () => void }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    ref.current?.focus();
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && fechar();
    window.addEventListener('keydown', tecla);
    return () => window.removeEventListener('keydown', tecla);
  }, [caso.id, fechar]);

  const nivel = NIVEIS.find((n) => n.id === caso.nivel)!;

  return (
    <aside className="detalhe" ref={ref} tabIndex={-1} aria-labelledby="detalhe-titulo" role="complementary">
      <div className="detalhe-topo">
        <span className="balao balao-grande" aria-hidden="true">
          {caso.item}
        </span>
        <span className="detalhe-rotulo">Detalhe do item {caso.item}</span>
        <button className="fechar" onClick={fechar} aria-label="Fechar detalhe">
          <X size={22} strokeWidth={1.75} />
        </button>
      </div>
      <h2 id="detalhe-titulo">{caso.titulo}</h2>
      <p className="detalhe-resumo">{caso.resumo}</p>

      <div className="carimbo carimbo-leitura">
        <div className="cel">
          <span className="cel-rotulo">Nível</span>
          <b>{nivel.rotulo}</b>
          <small>{nivel.frase}</small>
        </div>
        <div className="cel">
          <span className="cel-rotulo">Escala</span>
          <b>{rotulo(ESCALAS, caso.escala)}</b>
        </div>
        <div className="cel">
          <span className="cel-rotulo">Contexto</span>
          <b>{rotulo(CONTEXTOS, caso.contexto)}</b>
        </div>
        <div className="cel">
          <span className="cel-rotulo">Maturidade</span>
          <b>{rotulo(MATURIDADES, caso.maturidade)}</b>
        </div>
        <div className="cel">
          <span className="cel-rotulo">Área</span>
          <b>{caso.funcao}</b>
        </div>
        <div className="cel">
          <span className="cel-rotulo">Setor</span>
          <b>{caso.setor || '—'}</b>
        </div>
        <div className="cel cel-larga">
          <span className="cel-rotulo">Ferramentas</span>
          <b>{caso.ferramentas.length ? nomes(caso.ferramentas) : '—'}</b>
        </div>
        {caso.resultado && (
          <div className="cel cel-larga">
            <span className="cel-rotulo">Resultado dito</span>
            <b>{caso.resultado}</b>
          </div>
        )}
        <div className="cel">
          <span className="cel-rotulo">Quem</span>
          <b>{caso.nome || 'Anônimo'}</b>
        </div>
        <div className="cel">
          <span className="cel-rotulo">Data</span>
          <b>{dataCurta(caso.criado_em)}</b>
        </div>
      </div>

      {caso.conversar && <p className="topa-linha">Topa mostrar isso no dia 13.</p>}

      <h3 className="titulo-campo">Como a pessoa contou</h3>
      <blockquote className="original">{caso.texto}</blockquote>
    </aside>
  );
}
