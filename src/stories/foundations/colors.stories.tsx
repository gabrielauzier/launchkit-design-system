import { useEffect, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

// Every colour token of `styles/tokens.css`, grouped for reading.
// `colors.test.tsx` fails when a token of the stylesheet is missing here.
const COLOR_GROUPS: { title: string; description: string; tokens: string[] }[] = [
  {
    title: 'Superfícies e texto',
    description: 'Fundos, textos, bordas e o anel de foco dos componentes.',
    tokens: [
      '--background',
      '--foreground',
      '--card',
      '--card-foreground',
      '--popover',
      '--popover-foreground',
      '--primary',
      '--primary-foreground',
      '--secondary',
      '--secondary-foreground',
      '--muted',
      '--muted-foreground',
      '--accent',
      '--accent-foreground',
      '--destructive',
      '--destructive-foreground',
      '--border',
      '--input',
      '--ring',
    ],
  },
  {
    title: 'Gráficos',
    description: 'Séries categóricas, sempre nesta ordem.',
    tokens: [
      '--chart-1',
      '--chart-2',
      '--chart-3',
      '--chart-4',
      '--chart-5',
      '--chart-6',
      '--chart-7',
      '--chart-8',
    ],
  },
  {
    title: 'Status',
    description: 'Reservadas para estado. Nunca são usadas como série de gráfico.',
    tokens: ['--status-good', '--status-warning', '--status-serious', '--status-critical'],
  },
  {
    title: 'Sidebar',
    description: 'Cores do menu lateral.',
    tokens: [
      '--sidebar',
      '--sidebar-foreground',
      '--sidebar-primary',
      '--sidebar-primary-foreground',
      '--sidebar-accent',
      '--sidebar-accent-foreground',
      '--sidebar-border',
      '--sidebar-ring',
      '--sidebar-muted',
    ],
  },
]

const ALL_TOKENS = COLOR_GROUPS.flatMap((group) => group.tokens)

/**
 * The value each token has right now, read from the computed style of the
 * document root, where the theme class lives. It is read again whenever that
 * class changes, so the page follows the theme control of the toolbar.
 */
function useComputedTokens(): Record<string, string> {
  const [values, setValues] = useState<Record<string, string>>({})

  useEffect(() => {
    const root = document.documentElement
    const read = () => {
      const style = getComputedStyle(root)
      setValues(
        Object.fromEntries(ALL_TOKENS.map((token) => [token, style.getPropertyValue(token).trim()])),
      )
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return values
}

function ColorPalette() {
  const values = useComputedTokens()

  return (
    <div className="flex flex-col gap-10">
      {COLOR_GROUPS.map((group) => (
        <section key={group.title} className="flex flex-col gap-4">
          <div>
            <h2 className="text-lg font-semibold">{group.title}</h2>
            <p className="text-sm text-muted-foreground">{group.description}</p>
          </div>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(13rem,1fr))] gap-3">
            {group.tokens.map((token) => (
              <li key={token} className="flex items-center gap-3 rounded-lg border bg-card p-3">
                <span
                  aria-hidden
                  className="size-10 shrink-0 rounded-md border"
                  style={{ backgroundColor: `var(${token})` }}
                />
                <span className="flex min-w-0 flex-col">
                  <code className="text-xs font-medium break-all">{token}</code>
                  <code className="text-xs text-muted-foreground" data-token-value={token}>
                    {values[token]}
                  </code>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

const meta = {
  title: 'Fundamentos/Cores',
  component: ColorPalette,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Os tokens de cor da folha de estilos, com o valor no tema ativo. Troque o tema na barra de ferramentas para ver os valores do tema escuro.',
      },
    },
  },
} satisfies Meta<typeof ColorPalette>

export default meta
type Story = StoryObj<typeof meta>

export const Palette: Story = { name: 'Paleta' }
