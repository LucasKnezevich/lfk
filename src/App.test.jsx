/* eslint-disable no-undef */
import React from 'react'
import { render, screen } from '@testing-library/react'
import App from './App.jsx'

test('renders app header title', () => {
  render(<App />)
  const titleLink = screen.getByRole('link', { name: /lucas knezevich/i })
  expect(titleLink).toBeInTheDocument()
})
