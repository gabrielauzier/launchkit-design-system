import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBR } from 'date-fns/locale'

import { Calendar, type CalendarProps } from '../index'

// Fixed dates: the page shows the same month and the same "today" whatever
// the day it is opened.
const SELECTED = new Date(2026, 2, 18)
const TODAY = new Date(2026, 2, 10)

const isWeekend = (date: Date) => date.getDay() === 0 || date.getDay() === 6

// Calendar is controlled. The wrapper keeps the selected day, starting from
// the story's `selected`, so the story answers clicks.
function CalendarField({ selected: initialSelected, onSelect, ...props }: CalendarProps) {
  const [selected, setSelected] = useState(initialSelected)
  return (
    <Calendar
      {...props}
      selected={selected}
      onSelect={(date) => {
        setSelected(date)
        onSelect?.(date)
      }}
    />
  )
}

const meta = {
  title: 'Componentes/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Calendário de um mês para escolher um dia. O título alterna para a escolha do mês e do ano. Os nomes dos meses e dos dias vêm do `locale` do date-fns.',
      },
    },
  },
  args: { selected: SELECTED, today: TODAY, className: 'rounded-xl border' },
  argTypes: {
    // The date control hands back a timestamp, not a Date.
    selected: { control: false },
    defaultMonth: { control: false },
    today: { control: false },
    locale: { control: false },
    weekStartsOn: { control: 'select', options: [undefined, 0, 1, 2, 3, 4, 5, 6] },
  },
  render: (args) => <CalendarField {...args} />,
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: {
      description: {
        story: 'Sem `locale`, os textos saem em inglês. O dia 18 está selecionado e o dia 10 é o "hoje".',
      },
    },
  },
}

export const Portuguese: Story = {
  name: 'Em português',
  args: { locale: ptBR },
}

export const WeekStartsOnMonday: Story = {
  name: 'Semana a partir de segunda',
  args: { locale: ptBR, weekStartsOn: 1 },
}

export const DisabledDays: Story = {
  name: 'Dias desabilitados',
  parameters: {
    docs: { description: { story: '`disabled` recebe cada dia e devolve se ele não pode ser escolhido. Aqui, os fins de semana.' } },
  },
  args: { locale: ptBR, disabled: isWeekend },
}

export const LabelledDays: Story = {
  name: 'Dias com nome acessível',
  parameters: {
    docs: {
      description: {
        story:
          'Com `labelDay`, cada dia ganha um nome acessível completo e os estados de selecionado e de hoje são anunciados.',
      },
    },
  },
  args: {
    locale: ptBR,
    labelDay: (date) =>
      date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }),
  },
}
