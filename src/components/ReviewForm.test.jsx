import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ReviewForm from './ReviewForm.jsx'

function renderReviewForm(onSubmitReview = vi.fn()) {
  render(
    <ReviewForm onSubmitReview={onSubmitReview}>
      <div className="review-form-row">
        <ReviewForm.Author />
        <ReviewForm.Rating />
      </div>
      <ReviewForm.Comment />
      <ReviewForm.Success />
      <ReviewForm.Submit />
    </ReviewForm>,
  )
  return { onSubmitReview }
}

describe('ReviewForm compound components', () => {
  it('[component] composes fields and disables submit while the review is empty', () => {
    renderReviewForm()

    expect(screen.getByLabelText('Your name (optional)')).toBeInTheDocument()
    expect(screen.getByLabelText('Your review')).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Select star rating' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Post Review' })).toBeDisabled()
  })

  it('[component] displays an inline validation error after an invalid field is blurred', async () => {
    const user = userEvent.setup()
    renderReviewForm()

    await user.click(screen.getByLabelText('Your review'))
    await user.tab()

    expect(screen.getByText('Write a review before submitting.')).toBeInTheDocument()
    expect(screen.getByLabelText('Your review')).toHaveAttribute('aria-invalid', 'true')
  })

  it('[interaction] submits valid review data and announces success', async () => {
    const user = userEvent.setup()
    const { onSubmitReview } = renderReviewForm()

    await user.type(screen.getByLabelText('Your name (optional)'), 'Ada Cook')
    await user.type(
      screen.getByLabelText('Your review'),
      'The curry was rich and easy to prepare.',
    )
    await user.click(screen.getByRole('button', { name: '3 stars' }))
    await user.click(screen.getByRole('button', { name: 'Post Review' }))

    expect(onSubmitReview).toHaveBeenCalledWith({
      author: 'Ada Cook',
      rating: 3,
      comment: 'The curry was rich and easy to prepare.',
    })
    expect(screen.getByRole('status')).toHaveTextContent('Your review was saved.')
    expect(screen.getByLabelText('Your review')).toHaveValue('')
    expect(screen.getByRole('button', { name: 'Post Review' })).toBeDisabled()
  })
})
