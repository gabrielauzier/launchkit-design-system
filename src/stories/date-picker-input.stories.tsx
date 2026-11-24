import { useId, useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { DatePickerInput, Label } from '../index'

type DatePickerInputProps = ComponentProps<typeof DatePickerInput>

// DatePickerInput is controlled. The field keeps the date, starting from the
// story's `value`, so the story answers a pick.
function DueDateField({ value: initialValue, onChange, ...props }: DatePickerInputProps) {
  const id = useId()
  const [value, setValue] = useState(initialValue)
  return (
    <div className="grid justify-items-start gap-2">
      <Label htmlFor={id}>Prazo</Label>
      <DatePickerInput
        {...props}
        id={id}
        value={value}
        onChange={(next) => {
          setValue(next)
          onChange(next)
        }}
      />
    </div>
  )
}

const meta = {
  title: 'Componentes/DatePickerInput',
  component: DatePickerInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Campo de data que abre um calendário. O valor é um texto `AAAA-MM-DD`. O formato exibido segue o `dateLocale` do `DesignSystemProvider` e os nomes do calendário seguem o idioma do i18n.',
      },
      // The calendar is portalled into the page body, so each story gets a
      // frame of its own in the documentation page.
      story: { inline: false, iframeHeight: 120 },
    },
  },
  // A fixed date: the page shows the same month whatever the day it is opened.
  args: { value: '2026-03-18', disabled: false, align: 'start', onChange: () => {} },
  argTypes: {
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
  },
  // The key remounts the field when the `value` control changes.
  render: (args) => <DueDateField {...args} key={args.value} />,
} satisfies Meta<typeof DatePickerInput>

export default meta
type Story = StoryObj<typeof meta>

// The component keeps its open state to itself, so the open stories click the
// trigger once they are mounted.
const openCalendar: Story['play'] = async ({ canvas }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Prazo' }))
}

const openStory = { docs: { story: { inline: false, iframeHeight: 460, autoplay: true } } }

export const Open: Story = {
  name: 'Aberto',
  parameters: openStory,
  play: openCalendar,
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado: o campo abre o calendário.' } },
  },
}

export const Empty: Story = {
  name: 'Vazio',
  parameters: {
    docs: { description: { story: 'Sem valor, o campo mostra o `placeholder`.' } },
  },
  args: { value: '', placeholder: 'Sem prazo' },
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { disabled: true },
}

export const Portuguese: Story = {
  name: 'Em português',
  parameters: { ...openStory, locale: 'pt-BR' },
  play: openCalendar,
}
