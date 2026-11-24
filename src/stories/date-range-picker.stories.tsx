import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { userEvent } from 'storybook/test'

import { DateRangePicker, type DateRangePickerProps } from '../index'

type RangeVariant = NonNullable<DateRangePickerProps['variant']>
type RangeSize = NonNullable<DateRangePickerProps['size']>

// Typed over the unions of the component: a variant or size added to
// DateRangePicker without an entry here fails the typecheck.
const VARIANT_LABELS: Record<RangeVariant, string> = {
  button: 'Botão',
  segment: 'Segmento',
}

const SIZE_LABELS: Record<RangeSize, string> = {
  default: 'Padrão',
  sm: 'Pequeno',
}

const variants = Object.keys(VARIANT_LABELS) as RangeVariant[]
const sizes = Object.keys(SIZE_LABELS) as RangeSize[]

// DateRangePicker is controlled. The field keeps the range, starting from the
// story's `from` and `to`, so the story answers "Apply".
function RangeField({ from: initialFrom, to: initialTo, onChange, ...props }: DateRangePickerProps) {
  const [range, setRange] = useState({ from: initialFrom, to: initialTo })
  return (
    <DateRangePicker
      {...props}
      from={range.from}
      to={range.to}
      onChange={(from, to) => {
        setRange({ from, to })
        onChange(from, to)
      }}
    />
  )
}

const Caption = ({ children }: { children: string }) => (
  <span className="text-muted-foreground text-xs">{children}</span>
)

const meta = {
  title: 'Componentes/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Seletor de período com dois calendários. O intervalo só muda quando a pessoa confirma. Os textos vêm do i18n (`designSystemResources`) e o formato das datas vem do `displayLocale` do `DesignSystemProvider`.',
      },
      // The calendars are portalled into the page body, so each story gets a
      // frame of its own in the documentation page.
      story: { inline: false, iframeHeight: 120 },
    },
  },
  // Fixed dates: the page shows the same months whatever the day it is opened.
  args: {
    from: '2026-03-02',
    to: '2026-03-13',
    variant: 'button',
    size: 'sm',
    active: false,
    disallowFuture: false,
    onChange: () => {},
  },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    size: { control: 'inline-radio', options: sizes },
  },
  // The key remounts the field when the `from` or `to` control changes.
  render: (args) => <RangeField {...args} key={`${args.from}/${args.to}`} />,
} satisfies Meta<typeof DateRangePicker>

export default meta
type Story = StoryObj<typeof meta>

// The component keeps its open state to itself, so the open stories click the
// trigger once they are mounted.
const openCalendars: Story['play'] = async ({ canvas }) => {
  await userEvent.click(canvas.getByRole('button'))
}

const openStory = { docs: { story: { inline: false, iframeHeight: 520, autoplay: true } } }

export const Open: Story = {
  name: 'Aberto',
  parameters: openStory,
  play: openCalendars,
}

export const Default: Story = {
  name: 'Padrão',
  parameters: {
    docs: { description: { story: 'Fechado: o botão mostra o período e abre os calendários.' } },
  },
}

export const Empty: Story = {
  name: 'Vazio',
  parameters: {
    docs: {
      description: {
        story:
          'Sem período, o botão mostra o `placeholder`, ou o texto do i18n quando ele não é passado.',
      },
    },
  },
  args: { from: '', to: '' },
}

export const Variants: Story = {
  name: 'Variantes',
  parameters: {
    docs: {
      description: {
        story:
          '`button` é um botão com borda e ícone. `segment` é uma célula sem borda própria, para ficar dentro de um controle segmentado; `active` marca a célula escolhida, que passa a mostrar o período.',
      },
    },
  },
  render: (args) => (
    <div className="grid justify-items-start gap-6">
      {variants.map((variant) => (
        <div key={variant} className="grid justify-items-start gap-2">
          <Caption>{VARIANT_LABELS[variant]}</Caption>
          {variant === 'segment' ? (
            <div className="flex items-center gap-6">
              <div className="inline-flex overflow-hidden rounded-lg border">
                <RangeField {...args} variant={variant} label="Período" />
              </div>
              <div className="inline-flex overflow-hidden rounded-lg border">
                <RangeField {...args} variant={variant} label="Período" active />
              </div>
            </div>
          ) : (
            <RangeField {...args} variant={variant} />
          )}
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  name: 'Tamanhos',
  parameters: {
    docs: { description: { story: 'Todos os tamanhos da variante `button`.' } },
  },
  render: (args) => (
    <div className="flex items-end gap-6">
      {sizes.map((size) => (
        <div key={size} className="grid justify-items-start gap-2">
          <Caption>{SIZE_LABELS[size]}</Caption>
          <RangeField {...args} variant="button" size={size} label={SIZE_LABELS[size]} />
        </div>
      ))}
    </div>
  ),
}

export const RangeTooWide: Story = {
  name: 'Período acima do limite',
  parameters: {
    ...openStory,
    docs: {
      ...openStory.docs,
      description: {
        story:
          'Com `maxRangeYears`, um período mais longo que o limite mostra o erro e desabilita a confirmação.',
      },
    },
  },
  args: { from: '2024-01-10', to: '2026-03-13', maxRangeYears: 1 },
  play: openCalendars,
}

export const Portuguese: Story = {
  name: 'Em português',
  parameters: { ...openStory, locale: 'pt-BR' },
  play: openCalendars,
}
