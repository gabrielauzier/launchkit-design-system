import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { DurationInput } from '../index'

type DurationInputProps = ComponentProps<typeof DurationInput>
type DurationVariant = NonNullable<DurationInputProps['variant']>

// Typed over the union of the component: a variant added to DurationInput
// without an entry here fails the typecheck.
const VARIANT_LABELS: Record<DurationVariant, string> = {
  inline: 'Em linha',
  field: 'Campo',
}

const variants = Object.keys(VARIANT_LABELS) as DurationVariant[]

// DurationInput is controlled. The field keeps the text, starting from the
// story's `value`, so the story answers typing.
function DurationField({ value: initialValue, onChange, ...props }: DurationInputProps) {
  const [value, setValue] = useState(initialValue)
  return (
    <DurationInput
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        onChange(next)
      }}
    />
  )
}

const meta = {
  title: 'Componentes/DurationInput',
  component: DurationInput,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Campo de duração no formato `HH:MM`. Aceita só dígitos e mantém os dois-pontos fixos entre as horas e os minutos.',
      },
    },
  },
  args: {
    value: '01:30',
    variant: 'inline',
    disabled: false,
    'aria-label': 'Duração',
    onChange: () => {},
  },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
  },
  // The key remounts the field when the `value` control changes.
  render: (args) => <DurationField {...args} key={args.value} />,
} satisfies Meta<typeof DurationInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { name: 'Padrão' }

export const Variants: Story = {
  name: 'Variantes',
  parameters: {
    docs: {
      description: {
        story:
          '`inline` é o campo compacto do cartão de tarefa; `field` tem a aparência dos outros campos de um formulário.',
      },
    },
  },
  render: (args) => (
    <div className="flex items-end gap-6">
      {variants.map((variant) => (
        <div key={variant} className="grid gap-2">
          <span className="text-muted-foreground text-xs">{VARIANT_LABELS[variant]}</span>
          <DurationField
            {...args}
            variant={variant}
            aria-label={`Duração, ${VARIANT_LABELS[variant].toLowerCase()}`}
          />
        </div>
      ))}
    </div>
  ),
}

export const Empty: Story = {
  name: 'Vazio',
  args: { value: '' },
}

export const Disabled: Story = {
  name: 'Desabilitado',
  args: { variant: 'field', disabled: true },
}

export const Invalid: Story = {
  name: 'Inválido',
  args: { variant: 'field', value: '12:7', 'aria-invalid': true },
}
