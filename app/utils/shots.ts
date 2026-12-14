import type { Shot } from '~/data/types'

/** `src` (the largest file) and `srcset` for a screenshot under /img/projects. */
export function shotSources(shot: Shot): { src: string, srcset: string } {
  const widths = shot.widths ?? [960, 1600]
  const file = (width: number) => `/img/projects/${shot.file}-${width}.webp`
  return {
    src: file(widths[widths.length - 1] ?? 1600),
    srcset: widths.map(width => `${file(width)} ${width}w`).join(', '),
  }
}
