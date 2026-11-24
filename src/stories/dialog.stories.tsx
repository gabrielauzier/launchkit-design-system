import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../index'

const meta = {
  title: 'Componentes/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Janela modal para uma decisão ou um formulário curto. Prende o foco e fecha com Esc, com o botão de fechar ou com um clique fora.',
      },
      // A modal layer covers the whole page, so each story gets a frame of its
      // own in the documentation page.
      story: { inline: false, iframeHeight: 360 },
    },
  },
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">Excluir tarefa</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Excluir tarefa</DialogTitle>
          <DialogDescription>
            A tarefa e os registros de tempo dela são excluídos. Não dá para desfazer.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button variant="destructive">Excluir</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

export const Open: Story = {
  name: 'Aberto',
  args: { defaultOpen: true },
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado: o botão abre a janela.' } },
  },
}

export const FooterClose: Story = {
  name: 'Fechar no rodapé',
  parameters: {
    docs: {
      description: {
        story:
          'Com `showCloseButton={false}` no `DialogContent` e `showCloseButton` no `DialogFooter`, o botão de fechar sai do canto e vai para o rodapé. O texto do botão vem do componente, em inglês.',
      },
    },
  },
  args: { defaultOpen: true },
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">Ver atalhos</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Atalhos do teclado</DialogTitle>
          <DialogDescription>N cria uma tarefa. T inicia o cronômetro.</DialogDescription>
        </DialogHeader>
        <DialogFooter showCloseButton />
      </DialogContent>
    </Dialog>
  ),
}
