import { createJavaScriptRegexEngine } from '@shikijs/engine-javascript'
import { describe, expect, it } from 'vitest'
import { codeToTokensBase, createShikiInternal } from '../src'

describe('bash angle brackets highlighting', () => {
  it('should tokenize angle brackets correctly in `pfinfo <usual_guide>`', async () => {
    using shiki = await createShikiInternal({
      themes: [
        import('@shikijs/themes/nord'),
      ],
      langs: [
        import('@shikijs/langs/shellscript'),
      ],
      engine: createJavaScriptRegexEngine(),
    })

    const tokens = await codeToTokensBase(shiki, 'pfinfo <usual_guide>', {
      lang: 'shellscript',
      theme: 'nord',
    })

    const flatTokens = tokens.flat()

    // The `<` and `>` should be separate tokens, not merged with adjacent chars
    expect(flatTokens.some(t => t.content === '<')).toBe(true)
    expect(flatTokens.some(t => t.content === '>')).toBe(true)

    // `usual_guide` should be a single token, not split with the last char separate
    expect(flatTokens.some(t => t.content === 'usual_guide')).toBe(true)
  })

  it('should tokenize angle brackets correctly in `test <abcd>`', async () => {
    using shiki = await createShikiInternal({
      themes: [
        import('@shikijs/themes/nord'),
      ],
      langs: [
        import('@shikijs/langs/shellscript'),
      ],
      engine: createJavaScriptRegexEngine(),
    })

    const tokens = await codeToTokensBase(shiki, 'test <abcd>', {
      lang: 'shellscript',
      theme: 'nord',
    })

    const flatTokens = tokens.flat()

    expect(flatTokens.some(t => t.content === '<')).toBe(true)
    expect(flatTokens.some(t => t.content === '>')).toBe(true)
    expect(flatTokens.some(t => t.content === 'abcd')).toBe(true)
  })
})
