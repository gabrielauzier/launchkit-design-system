import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../index'

const meta = {
  title: 'Componentes/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Superfície que agrupa um conteúdo. O `Card` não tem espaçamento vertical próprio: quem o usa define o `py` e o `gap`.',
      },
    },
  },
  args: { className: 'w-80 gap-4 py-6' },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Padrão',
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Site novo</CardTitle>
        <CardDescription>12 tarefas, 4 concluídas</CardDescription>
      </CardHeader>
      <CardContent className="text-sm">32 h registradas nesta semana.</CardContent>
    </Card>
  ),
}

export const WithAction: Story = {
  name: 'Com ação',
  parameters: {
    docs: {
      description: {
        story: '`CardAction` fica no canto superior direito do cabeçalho.',
      },
    },
  },
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Site novo</CardTitle>
        <CardDescription>12 tarefas, 4 concluídas</CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Abrir
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="text-sm">32 h registradas nesta semana.</CardContent>
    </Card>
  ),
}

export const WithFooter: Story = {
  name: 'Com rodapé',
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Excluir projeto</CardTitle>
        <CardDescription>As tarefas e os registros de tempo do projeto são excluídos.</CardDescription>
      </CardHeader>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancelar</Button>
        <Button variant="destructive">Excluir</Button>
      </CardFooter>
    </Card>
  ),
}
