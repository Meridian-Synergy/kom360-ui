import '../src/tokens/tokens.css'
import '../src/tokens/base.css'

/**
 * Bascule de thème dans la barre d'outils. Toute modification d'interface se
 * vérifie dans les DEUX thèmes : la plupart des défauts de thème ne se voient
 * qu'à l'œil, et dans celui où l'on n'a pas développé.
 */
export const globalTypes = {
  theme: {
    description: 'Thème',
    defaultValue: 'light',
    toolbar: {
      title: 'Thème',
      icon: 'circlehollow',
      items: [
        { value: 'light', title: 'Clair' },
        { value: 'dark', title: 'Sombre' },
      ],
      dynamicTitle: true,
    },
  },
}

export const decorators = [
  (story: () => unknown, context: { globals: Record<string, string> }) => {
    const theme = context.globals.theme ?? 'light'
    document.documentElement.setAttribute('data-theme', theme)
    document.body.style.background = 'var(--k-color-bg)'
    document.body.style.color = 'var(--k-color-text)'
    return story()
  },
]

export const parameters = {
  layout: 'padded',
  backgrounds: { disable: true },
}
