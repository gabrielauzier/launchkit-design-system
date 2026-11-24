import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBR } from 'date-fns/locale'

import { MonthPicker } from '../index'

type MonthPickerProps = ComponentProps<typeof MonthPicker>

// A fixed month: the page shows the same year whatever the day it is opened.
const SELECTED_MONTH = new Date(2026, 2, 1)

// MonthPicker is controlled. The wrapper keeps the selected month, starting
// from the story's `selectedMonth`, so the story answers clicks.
function MonthField({ selectedMonth: initialMonth, onMonthSelect, ...props }: MonthPickerProps) {
  const [selectedMonth, setSelectedMonth] = useState(initialMonth)
  return (
    <MonthPicker
      {...props}
      selectedMonth={selectedMonth}
      onMonthSelect={(date) => {
        setSelectedMonth(date)
        onMonthSelect?.(date)
      }}
    />
  )
}

const meta = {
  title: 'Componentes/MonthPicker',
  component: MonthPicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Grade de meses de um ano, com navegação entre os anos. Os nomes dos meses vêm do `locale` do date-fns.',
      },
    },
  },
  args: { selectedMonth: SELECTED_MONTH, className: 'rounded-xl border' },
  argTypes: {
    // The date control hands back a timestamp, not a Date.
    selectedMonth: { control: false },
    minDate: { control: false },
    maxDate: { control: false },
    locale: { control: false },
  },
  render: (args) => <MonthField {...args} />,
} satisfies Meta<typeof MonthPicker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Sem `locale`, os meses saem em inglês.' } },
  },
}

export const Portuguese: Story = {
  name: 'Em português',
  args: { locale: ptBR },
}

export const Bounded: Story = {
  name: 'Com limites',
  parameters: {
    docs: {
      description: {
        story:
          'Com `minDate` e `maxDate`, os meses fora do intervalo ficam desabilitados e a navegação para nos anos do limite. Aqui, de fevereiro a setembro de 2026.',
      },
    },
  },
  args: { locale: ptBR, minDate: new Date(2026, 1, 1), maxDate: new Date(2026, 8, 30) },
}
