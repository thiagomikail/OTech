import { useState, type ReactNode } from 'react';
import { classificar, salvar } from '../api';
import { CONTEXTOS, ESCALAS, MATURIDADES, NIVEIS, TEXTO_MAX, TEXTO_MIN, type Campos, type Caso, type Ferramenta } from '../tipos';

type Fase = 'escrevendo' | 'lendo' | 'conferindo' | 'pregando' | 'pregado';

export default function NovoCaso({ aoPregar }: { aoPregar: (c: Caso) => void }) {
  const [texto, setTexto] = useState('');
  const [nome, setNome] = useState('');
  const [setor, setSetor] = useState('');
  const [campos, setCampos] = useState<Campos | null>(null);
  const [fase, setFase] = useState<Fase>('escrevendo');
  const [erro, setErro] = useState('');

  const tamanho = texto.trim().length;
  const curto = tamanho < TEXTO_MIN;

  async function lerCaso() {
    setErro('');
    setFase('lendo');
    try {
      const r = await classificar(texto);
      if (r.foraDoAssunto) {
        setErro('Não achamos IA nesse texto. Conte o que você faz e com qual ferramenta.');
        setFase('escrevendo');
        return;
      }
      setCampos(r.campos!);
      setFase('conferindo');
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Falhou.');
      setFase('escrevendo');
    }
  }

  async function pregar() {
    if (!campos) return;
    setErro('');
    setFase('pregando');
    try {
      const { caso } = await salvar(texto, campos, nome, setor);
      aoPregar(caso);
      setFase('pregado');
    } catch (e) {
      setErro(e instanceof Error ? e.message : 'Falhou.');
      setFase('conferindo');
    }
  }

  function outro() {
    setTexto('');
    setCampos(null);
    setErro('');
    setFase('escrevendo');
  }

  const mudar = <K extends keyof Campos>(k: K, v: Campos[K]) => setCampos((c) => (c ? { ...c, [k]: v } : c));

  if (fase === 'pregado')
    return (
      <section className="novo novo-feito" aria-live="polite">
        <h2 className="titulo-campo">Está na prancha</h2>
        <p>Obrigado. Procure a nuvem vermelha: é o seu caso.</p>
        <button className="botao" onClick={outro}>
          Contar mais um
        </button>
      </section>
    );

  return (
    <section className="novo" aria-labelledby="novo-titulo">
      <h2 className="titulo-campo" id="novo-titulo">
        Seu caso
      </h2>

      {(fase === 'escrevendo' || fase === 'lendo') && (
        <>
          <label className="campo-texto">
            <span className="vh">Conte como você usa IA</span>
            <textarea
              value={texto}
              onChange={(e) => setTexto(e.target.value.slice(0, TEXTO_MAX))}
              placeholder="Uso o Claude para revisar contratos de fornecedor antes de mandar pro jurídico. Ganho umas 3 horas por semana."
              rows={7}
              disabled={fase === 'lendo'}
            />
          </label>
          <p className="dica">
            Trabalho ou casa, tanto faz. Diga o que você faz, com qual ferramenta e o que mudou. Se topar mostrar no dia 13, avise.
          </p>
          {erro && (
            <p className="aviso erro" role="alert">
              {erro}
            </p>
          )}
          <button className="botao" onClick={lerCaso} disabled={curto || fase === 'lendo'}>
            {fase === 'lendo' ? 'Lendo…' : 'Preencher o carimbo'}
          </button>
          {fase === 'lendo' && <CarimboRascunho />}
        </>
      )}

      {(fase === 'conferindo' || fase === 'pregando') && campos && (
        <div className="conferir">
          <p className="dica">Pronto. Confira cada campo e corrija o que saiu errado. A palavra final é sua.</p>
          <div className="carimbo carimbo-edicao">
            <label className="cel cel-larga">
              <span className="cel-rotulo">Título</span>
              <input value={campos.titulo} maxLength={90} onChange={(e) => mudar('titulo', e.target.value)} />
            </label>
            <label className="cel cel-larga">
              <span className="cel-rotulo">Resumo</span>
              <textarea value={campos.resumo} maxLength={400} rows={3} onChange={(e) => mudar('resumo', e.target.value)} />
            </label>
            <Grupo rotulo="Nível">
              <Segmentos nome="nivel" opcoes={[...NIVEIS].reverse()} valor={campos.nivel} mudar={(v) => mudar('nivel', v)} />
            </Grupo>
            <Grupo rotulo="Escala">
              <Segmentos nome="escala" opcoes={ESCALAS} valor={campos.escala} mudar={(v) => mudar('escala', v)} />
            </Grupo>
            <Grupo rotulo="Contexto">
              <Segmentos nome="contexto" opcoes={CONTEXTOS} valor={campos.contexto} mudar={(v) => mudar('contexto', v)} />
            </Grupo>
            <Grupo rotulo="Maturidade">
              <Segmentos nome="maturidade" opcoes={MATURIDADES} valor={campos.maturidade} mudar={(v) => mudar('maturidade', v)} />
            </Grupo>
            <label className="cel cel-larga">
              <span className="cel-rotulo">Área</span>
              <input value={campos.funcao} maxLength={60} onChange={(e) => mudar('funcao', e.target.value)} />
            </label>
            <Pecas lista={campos.ferramentas} mudar={(v) => mudar('ferramentas', v)} />
            <label className="cel cel-larga">
              <span className="cel-rotulo">Resultado (se você contou)</span>
              <input value={campos.resultado ?? ''} maxLength={240} onChange={(e) => mudar('resultado', e.target.value || null)} placeholder="—" />
            </label>
            <label className="cel">
              <span className="cel-rotulo">Nome (opcional)</span>
              <input value={nome} maxLength={60} onChange={(e) => setNome(e.target.value)} placeholder="Anônimo" autoComplete="name" />
            </label>
            <label className="cel">
              <span className="cel-rotulo">Setor (opcional)</span>
              <input value={setor} maxLength={60} onChange={(e) => setSetor(e.target.value)} placeholder="Óleo e gás" />
            </label>
            <label className="cel cel-larga cel-check">
              <input type="checkbox" checked={campos.conversar} onChange={(e) => mudar('conversar', e.target.checked)} />
              <span>Topo mostrar isso no dia 13</span>
            </label>
          </div>
          {erro && (
            <p className="aviso erro" role="alert">
              {erro}
            </p>
          )}
          <div className="acoes">
            <button className="botao" onClick={pregar} disabled={fase === 'pregando' || !campos.titulo.trim() || !campos.resumo.trim() || !campos.funcao.trim()}>
              {fase === 'pregando' ? 'Pregando…' : 'Pregar na prancha'}
            </button>
            <button className="link" onClick={() => setFase('escrevendo')} disabled={fase === 'pregando'}>
              Editar o texto
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function Grupo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <fieldset className="cel cel-larga">
      <legend className="cel-rotulo">{rotulo}</legend>
      {children}
    </fieldset>
  );
}

function Segmentos<T extends string>({ nome, opcoes, valor, mudar }: { nome: string; opcoes: { id: T; rotulo: string }[]; valor: T; mudar: (v: T) => void }) {
  return (
    <div className="segmentos">
      {opcoes.map((o) => (
        <label key={o.id} className={o.id === valor ? 'seg ativo' : 'seg'}>
          <input type="radio" name={nome} value={o.id} checked={o.id === valor} onChange={() => mudar(o.id)} />
          {o.rotulo}
        </label>
      ))}
    </div>
  );
}

/** Enquanto o Gemini lê: o carimbo sendo traçado, célula por célula. */
function CarimboRascunho() {
  return (
    <div className="carimbo carimbo-rascunho" aria-hidden="true">
      {['Título', 'Nível', 'Escala', 'Contexto', 'Área', 'Ferramentas'].map((r, i) => (
        <div key={r} className={i === 0 ? 'cel cel-larga' : 'cel'} style={{ animationDelay: `${i * 160}ms` }}>
          <span className="cel-rotulo">{r}</span>
          <i className="traco" />
        </div>
      ))}
    </div>
  );
}

/** The tools, one per row like a parts list: what it is, who makes it, which model (only if said). */
function Pecas({ lista, mudar }: { lista: Ferramenta[]; mudar: (v: Ferramenta[]) => void }) {
  const trocar = (i: number, f: Partial<Ferramenta>) => mudar(lista.map((x, k) => (k === i ? { ...x, ...f } : x)));
  return (
    <fieldset className="cel cel-larga cel-pecas">
      <legend className="cel-rotulo">Ferramentas</legend>
      {lista.length > 0 && (
        <table className="pecas">
          <thead className="vh">
            <tr>
              <th scope="col">Ferramenta</th>
              <th scope="col">Empresa</th>
              <th scope="col">Modelo</th>
              <th>
                <span className="vh">Tirar</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lista.map((f, i) => (
              <tr key={i}>
                <td>
                  <input aria-label={`Ferramenta ${i + 1}`} value={f.nome} maxLength={40} placeholder="Ferramenta" onChange={(e) => trocar(i, { nome: e.target.value })} />
                </td>
                <td>
                  <input aria-label={`Fabricante da ferramenta ${i + 1}`} value={f.fabricante} maxLength={40} placeholder="Empresa" onChange={(e) => trocar(i, { fabricante: e.target.value })} />
                </td>
                <td>
                  <input
                    aria-label={`Modelo da ferramenta ${i + 1}`}
                    value={f.modelo ?? ''}
                    maxLength={40}
                    placeholder="Modelo não citado"
                    onChange={(e) => trocar(i, { modelo: e.target.value || null })}
                  />
                </td>
                <td>
                  <button type="button" className="tirar" aria-label={`Tirar ${f.nome || 'esta ferramenta'}`} onClick={() => mudar(lista.filter((_, k) => k !== i))}>
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {lista.length < 8 && (
        <button type="button" className="link" onClick={() => mudar([...lista, { nome: '', fabricante: '', modelo: null, tipo: 'area' }])}>
          + Ferramenta
        </button>
      )}
    </fieldset>
  );
}
