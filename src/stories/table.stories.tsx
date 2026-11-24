import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '../index'

const ROWS = [
  { project: 'Site novo', tasks: 12, time: '32 h' },
  { project: 'Aplicativo', tasks: 8, time: '21 h' },
  { project: 'Suporte', tasks: 5, time: '9 h' },
]

const meta = {
  title: 'Componentes/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Tabela de dados. O `Table` rola na horizontal quando o conteúdo não cabe na largura.',
      },
    },
  },
  // The parts only wrap native table elements, so the docs addon finds no
  // prop of their own to list. These two are what a screen sets on them.
  argTypes: {
    className: {
      control: 'text',
      description:
        'Classes a mais para o elemento. `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell` e `TableCaption` aceitam `className` e juntam o valor às classes que já têm.',
      table: { type: { summary: 'string' } },
    },
    children: {
      control: false,
      description:
        'As partes da tabela: `TableCaption`, `TableHeader`, `TableBody` e `TableFooter` dentro do `Table`; `TableRow` dentro deles; `TableHead` e `TableCell` dentro de `TableRow`. Cada parte também repassa os atributos do elemento nativo que desenha (`colSpan`, `data-state` e os demais).',
      table: { type: { summary: 'ReactNode' } },
    },
  },
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Projeto</TableHead>
          <TableHead>Tarefas</TableHead>
          <TableHead className="text-right">Tempo</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROWS.map((row) => (
          <TableRow key={row.project}>
            <TableCell>{row.project}</TableCell>
            <TableCell>{row.tasks}</TableCell>
            <TableCell className="text-right">{row.time}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
} satisfies Meta<typeof Table>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const WithFooterAndCaption: Story = {
  name: 'Com rodapé e legenda',
  render: (args) => (
    <Table {...args}>
      <TableCaption>Tempo registrado nesta semana</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Projeto</TableHead>
          <TableHead>Tarefas</TableHead>
          <TableHead className="text-right">Tempo</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROWS.map((row) => (
          <TableRow key={row.project}>
            <TableCell>{row.project}</TableCell>
            <TableCell>{row.tasks}</TableCell>
            <TableCell className="text-right">{row.time}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right">62 h</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

export const SelectedRow: Story = {
  name: 'Linha selecionada',
  parameters: {
    docs: {
      description: { story: 'A linha com `data-state="selected"` ganha o fundo de seleção.' },
    },
  },
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Projeto</TableHead>
          <TableHead>Tarefas</TableHead>
          <TableHead className="text-right">Tempo</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ROWS.map((row, index) => (
          <TableRow key={row.project} data-state={index === 1 ? 'selected' : undefined}>
            <TableCell>{row.project}</TableCell>
            <TableCell>{row.tasks}</TableCell>
            <TableCell className="text-right">{row.time}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
