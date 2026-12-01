/**
 * Trama de fibras (vetorial, determinística) usada na abertura e na seção 2.
 * Linhas onduladas paralelas com algumas fibras cruzadas: sugere a textura
 * de um tendão ou ligamento sem simular tecido se reconstruindo.
 */

export type Fiber = { d: string; strong: boolean; cross: boolean };

const round = (n: number) => Math.round(n * 10) / 10;

function wavy(y: number, x0: number, x1: number, segs: number, amp: number, flip: boolean) {
  const seg = (x1 - x0) / segs;
  let d = `M ${round(x0)} ${round(y)}`;
  for (let k = 0; k < segs; k++) {
    const a = amp * (k % 2 === 0 ? 1 : -1) * (flip ? -1 : 1);
    const sx = x0 + k * seg;
    d += ` C ${round(sx + seg / 3)} ${round(y - a)} ${round(sx + (2 * seg) / 3)} ${round(y - a)} ${round(sx + seg)} ${round(y)}`;
  }
  return d;
}

/** Fibras dentro da caixa [0, size] × [0, size]. Gire/posicione com `transform` no grupo. */
export function weave(size = 400): { main: Fiber[]; cross: Fiber[] } {
  const main: Fiber[] = [];
  const rows = 15;
  for (let i = 0; i < rows; i++) {
    const y = ((i + 0.5) * size) / rows;
    const amp = 2.5 + ((i * 7) % 4);
    main.push({ d: wavy(y, -20, size + 20, 7, amp, i % 3 === 0), strong: i % 4 === 1, cross: false });
  }
  const cross: Fiber[] = [];
  for (let i = 0; i < 5; i++) {
    const y = ((i + 0.8) * size) / 5.4;
    cross.push({ d: wavy(y, -20, size + 20, 5, 4, i % 2 === 0), strong: false, cross: true });
  }
  return { main, cross };
}
