export type Variant = {
  cmd: string
  /** Flags and keywords that must all appear in the typed arguments. */
  tokens: string[]
  description: string
  output: string[]
  /** Extra positional arguments beyond `tokens` are captured as {target}. */
  target?: boolean
  defaultTarget?: string
}

export function v(
  cmd: string,
  tokens: string[],
  description: string,
  output: string[],
  target?: boolean,
  defaultTarget?: string,
): Variant {
  return { cmd, tokens, description, output, target, defaultTarget }
}
