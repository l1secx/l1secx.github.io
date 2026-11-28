import type { Variant } from '../variant.ts'
import { VARIANTS_A } from './variants-a.ts'
import { VARIANTS_B } from './variants-b.ts'

/** All curated command+flag records. Bare invocations of COMMAND_LIST add one record each. */
export const VARIANTS: Variant[] = [...VARIANTS_A, ...VARIANTS_B]

// Development guard: duplicate records would silently break matching.
const seen = new Set<string>()
for (const variant of VARIANTS) {
  const key = `${variant.cmd}|${[...variant.tokens].sort().join(' ')}`
  if (seen.has(key)) {
    throw new Error(`Duplicate terminal variant: ${key}`)
  }
  seen.add(key)
}

export const VARIANT_COUNT: number = VARIANTS.length
