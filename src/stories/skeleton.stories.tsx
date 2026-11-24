import type { Meta, StoryObj } from '@storybook/react-vite'

import { Skeleton } from '../index'

const meta = {
  title: 'Componentes/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Marcador de um conteúdo que ainda está carregando. O tamanho e a forma vêm de `className`.',
      },
    },
  },
  args: { className: 'h-4 w-56' },
} satisfies Meta<typeof Skeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const TaskRow: Story = {
  name: 'Linha de tarefa',
  parameters: {
    docs: { description: { story: 'Vários marcadores montam a forma do conteúdo que vai chegar.' } },
  },
  render: () => (
    <div className="flex w-80 items-center gap-3">
      <Skeleton className="size-8 rounded-full" />
      <div className="grid flex-1 gap-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3 w-32" />
      </div>
    </div>
  ),
}
