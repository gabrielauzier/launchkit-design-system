import type { Meta, StoryObj } from '@storybook/react-vite'
import { ThemeProvider } from 'next-themes'
import { toast } from 'sonner'

import { Button, Toaster } from '../index'

type ToastKind = 'success' | 'info' | 'warning' | 'error' | 'loading'

// One entry per icon the Toaster sets.
const KIND_LABELS: Record<ToastKind, { button: string; message: string }> = {
  success: { button: 'Sucesso', message: 'Tarefa salva' },
  info: { button: 'Informação', message: 'O cronômetro continua em segundo plano' },
  warning: { button: 'Aviso', message: 'A tarefa vence hoje' },
  error: { button: 'Erro', message: 'Não foi possível salvar a tarefa' },
  loading: { button: 'Carregando', message: 'Salvando a tarefa' },
}

const kinds = Object.keys(KIND_LABELS) as ToastKind[]

const meta = {
  title: 'Componentes/Sonner',
  component: Toaster,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Região onde os avisos (toasts) aparecem. O app monta um `Toaster` na raiz e dispara os avisos com `toast` do pacote `sonner`. O tema vem do `next-themes`: aqui, as histórias montam o provedor de tema com o tema da barra.',
      },
      // Every Toaster on a page shows every toast, so each story gets a frame
      // of its own in the documentation page.
      story: { inline: false, iframeHeight: 220 },
    },
  },
  args: { position: 'bottom-right' },
  argTypes: {
    position: {
      control: 'select',
      options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'],
    },
  },
  // The stories supply the theme provider the Toaster reads, as the app does
  // at its root, set to the theme of the toolbar. `useTheme` gives the Toaster
  // the provider's own theme, not the forced one, so that theme is also the
  // default, and the key starts the provider again when the toolbar changes.
  // The provider writes a data attribute and nothing else: the `dark` class
  // belongs to the theme control.
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme === 'dark' ? 'dark' : 'light'
      return (
        <ThemeProvider
          key={theme}
          forcedTheme={theme}
          defaultTheme={theme}
          attribute="data-toast-theme"
          storageKey="launchkit-ds-toast-story-theme"
          enableSystem={false}
          enableColorScheme={false}
        >
          <Story />
        </ThemeProvider>
      )
    },
  ],
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Padrão',
  render: (args) => (
    <>
      <Button onClick={() => toast.success('Tarefa salva')}>Salvar</Button>
      <Toaster {...args} />
    </>
  ),
}

export const Kinds: Story = {
  name: 'Tipos',
  parameters: {
    docs: { description: { story: 'Cada tipo de aviso tem o seu ícone.' } },
  },
  render: (args) => (
    <>
      <div className="flex flex-wrap gap-3">
        {kinds.map((kind) => (
          <Button key={kind} variant="outline" onClick={() => toast[kind](KIND_LABELS[kind].message)}>
            {KIND_LABELS[kind].button}
          </Button>
        ))}
      </div>
      <Toaster {...args} />
    </>
  ),
}

export const WithAction: Story = {
  name: 'Com descrição e ação',
  render: (args) => (
    <>
      <Button
        variant="outline"
        onClick={() =>
          toast('Tarefa excluída', {
            description: 'Revisar proposta',
            action: { label: 'Desfazer', onClick: () => {} },
          })
        }
      >
        Excluir tarefa
      </Button>
      <Toaster {...args} />
    </>
  ),
}
