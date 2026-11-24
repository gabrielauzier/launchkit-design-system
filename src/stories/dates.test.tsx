/**
 * The Portuguese story of the date range picker opens its popover by itself
 * and must show the texts of the package in Portuguese. The popover is
 * portalled into `document.body`, which is where `screen` looks.
 */
import { composeStories, setProjectAnnotations } from '@storybook/react-vite'
import { screen } from '@testing-library/react'
import { expect, it } from 'vitest'

import preview from '../../.storybook/preview'
import * as dateRangePickerStories from './date-range-picker.stories'

setProjectAnnotations([preview])

it('date-range-picker: the Portuguese story shows the "Aplicar" button', async () => {
  await composeStories(dateRangePickerStories).Portuguese.run()

  expect(screen.getByRole('button', { name: 'Aplicar' })).toBeInTheDocument()
})
