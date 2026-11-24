import type { Meta, StoryObj } from '@storybook/react-vite'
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
          'Região onde os avisos (toasts) aparecem. O app monta um `Toaster` na raiz e dispara os avisos com `toast` do pacote `sonner`. O tema vem do `next-themes`; sem um provedor de tema, como aqui, a história passa o tema da barra por `theme`.',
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
  // The story supplies the Toaster itself, with the theme of the toolbar.
  decorators: [
    (Story, context) => (
      <Story args={{ ...context.args, theme: context.globals.theme === 'dark' ? 'dark' : 'light' }} />
    ),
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
