/**
 * Drop-in ESLint Flat Config snippet enforcing Liquid Glass UI layer isolation:
 * - `src/pages/**` may ONLY compose templates and shared primitives while passing data.
 * - Pages cannot pass `className`, `style`, `dangerouslySetInnerHTML`, JSX spreads, or raw HTML elements.
 * - Pages cannot import second UI libraries directly.
 *
 * Merge this array into your project's `eslint.config.mjs`.
 */
export const liquidGlassUiLayerRules = [
  {
    files: ['src/pages/**/*.{js,jsx,ts,tsx}'],
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
    },
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'JSXAttribute[name.name=/^(className|class|style|dangerouslySetInnerHTML)$/]',
          message: 'Page files must not define inline styles or className overrides. Compose shared primitives and declared variants instead.',
        },
        {
          selector: 'JSXOpeningElement[name.type="JSXIdentifier"][name.name=/^[a-z]/]',
          message: 'Page files must not render raw HTML tags (e.g., <select>, <input>, <div>). Put markup inside src/ui or src/templates.',
        },
        {
          selector: 'JSXSpreadAttribute',
          message: 'Page files must pass explicit props so hidden style overrides cannot sneak through prop spreading.',
        },
      ],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^(?!@/(?:ui|templates|data|hooks|contracts)(?:/|$)|(?:\\.\\./)+(?:ui|templates|data|hooks|contracts)(?:/|$)|react$)',
              message: 'Page files may only import project shared UI layers, hooks/data, and React.',
            },
          ],
        },
      ],
    },
  },
];

export default liquidGlassUiLayerRules;
