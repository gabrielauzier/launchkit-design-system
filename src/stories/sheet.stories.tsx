import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Button,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../index'
import { containerArg } from './container-arg'

type SheetSide = NonNullable<ComponentProps<typeof SheetContent>['side']>
type SheetArgs = ComponentProps<typeof Sheet> & { side?: SheetSide }

function ExampleSheet({ side, ...props }: SheetArgs) {
  return (
    <Sheet {...props}>
      <SheetTrigger asChild>
        <Button variant="outline">Saiba mais</Button>
      </SheetTrigger>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>Sobre esta tela</SheetTitle>
          <SheetDescription>Como ler as notas e navegar pela música.</SheetDescription>
        </SheetHeader>
        <p className="px-4 text-sm">As notas descem até a linha de toque. A cor diz qual mão toca.</p>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Entendi</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

const meta = {
  title: 'Componentes/Sheet',
  component: Sheet,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Painel que desliza de uma borda da tela, para ajuda, detalhes ou um formulário que não deve tirar a pessoa da página. Prende o foco e fecha com Esc, com o botão de fechar ou com um clique fora. `side`, no `SheetContent`, escolhe a borda.',
      },
      // A modal layer covers the whole page, so each story gets a frame of its
      // own in the documentation page.
      story: { inline: false, iframeHeight: 420 },
    },
  },
  argTypes: {
    ...containerArg('SheetContent', ' O painel e o fundo passam a cobrir esse elemento, que precisa ser posicionado.'),
    defaultOpen: { description: 'Começa aberto.' },
    open: { description: 'Estado controlado: aberto ou fechado.' },
    onOpenChange: { description: 'Avisa quando o painel abre ou fecha.' },
  },
  render: (args) => <ExampleSheet {...args} />,
} satisfies Meta<typeof Sheet>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  name: 'Aberto',
  args: { defaultOpen: true },
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado: o botão abre o painel, que vem da direita.' } },
  },
}

export const Left: Story = {
  name: 'Da esquerda',
  args: { defaultOpen: true },
  render: (args) => <ExampleSheet {...args} side="left" />,
}

export const Bottom: Story = {
  name: 'De baixo',
  args: { defaultOpen: true },
  render: (args) => <ExampleSheet {...args} side="bottom" />,
  parameters: {
    docs: { description: { story: 'Ocupa a largura toda: a forma que cabe melhor no celular.' } },
  },
}

export const Top: Story = {
  name: 'De cima',
  args: { defaultOpen: true },
  render: (args) => <ExampleSheet {...args} side="top" />,
}
