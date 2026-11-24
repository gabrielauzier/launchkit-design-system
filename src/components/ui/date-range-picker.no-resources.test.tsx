/**
 * Not a copy of an app test: the app always has its texts loaded. A consumer
 * of the package may not have added `designSystemResources` yet, and the
 * picker must still render.
 */
import { createInstance } from 'i18next'
import { I18nextProvider, initReactI18next } from 'react-i18next'
import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'

import { DateRangePicker } from './date-range-picker'

it('shows the text key as placeholder when no translation is loaded', async () => {
  const i18n = createInstance()
  await i18n.use(initReactI18next).init({ lng: 'en', resources: {} })

  render(
    <I18nextProvider i18n={i18n}>
      <DateRangePicker from="" to="" onChange={vi.fn()} />
    </I18nextProvider>,
  )

  expect(screen.getByRole('button')).toHaveTextContent('common.dateRange.pickRange')
})
