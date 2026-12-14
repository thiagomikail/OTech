import type { Edicao } from "../tipos";
import { edicao as e20261102 } from "./2026-11-02";
import { edicao as e20261109 } from "./2026-11-09";
import { edicao as e20261116 } from "./2026-11-16";
import { edicao as e20261123 } from "./2026-11-23";
import { edicao as e20261130 } from "./2026-11-30";
import { edicao as e20261207 } from "./2026-12-07";
import { edicao as e20261214 } from "./2026-12-14";

/**
 * Todas as edições, da mais nova pra mais antiga. Edição nova: um arquivo
 * `AAAA-MM-DD.ts` com a segunda da semana, e uma linha aqui. O passo a passo
 * está em `lib/mercado/COMO-PUBLICAR.md`.
 */
export const EDICOES: Edicao[] = [e20261214, e20261207, e20261130, e20261123, e20261116, e20261109, e20261102].sort((a, b) => b.semana.localeCompare(a.semana));
