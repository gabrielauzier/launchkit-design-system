import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Play } from 'lucide-react'

import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../index'
import { containerArg } from './container-arg'

type TooltipSide = NonNullable<ComponentProps<typeof TooltipContent>['side']>

const SIDE_LABELS: Record<TooltipSide, string> = {
  top: 'Acima',
  right: 'À direita',
  bottom: 'Abaixo',
  left: 'À esquerda',
}

const sides = Object.keys(SIDE_LABELS) as TooltipSide[]

const meta = {
  title: 'Componentes/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Dica curta que aparece no hover ou no foco do gatilho. Precisa de um `TooltipProvider` acima dela, que o app monta uma vez na raiz.',
      },
      // The layer is portalled into the page body, so each story gets a frame
      // of its own in the documentation page.
      story: { inline: false, iframeHeight: 160 },
    },
    layout: 'centered',
  },
  // The stories supply the provider the tooltip needs, as the app does at its
  // root.
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
  argTypes: { ...containerArg('TooltipContent') },
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Iniciar cronômetro">
          <Play />
        </Button>
      </TooltipTrigger>
      <TooltipContent>Iniciar cronômetro</TooltipContent>
    </Tooltip>
  ),
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  name: 'Aberto',
  args: { defaultOpen: true },
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado: a dica aparece no hover ou no foco do botão.' } },
  },
}

export const Sides: Story = {
  name: 'Lados',
  parameters: {
    docs: {
      description: { story: 'O `side` do `TooltipContent` escolhe o lado em que a dica abre.' },
      story: { inline: false, iframeHeight: 200 },
    },
  },
  args: { open: true },
  render: (args) => (
    <div className="flex gap-28">
      {sides.map((side) => (
        <Tooltip {...args} key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline">{SIDE_LABELS[side]}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Hoje</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}
