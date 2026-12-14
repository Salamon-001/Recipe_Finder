import React from 'react'
import { StarIcon } from './Icons.jsx'

const REVIEW_MIN_LENGTH = 10
const REVIEW_MAX_LENGTH = 500
const REVIEW_AUTHOR_MAX_LENGTH = 40
const ReviewFormContext = React.createContext(null)

function validateReview(author, comment) {
  const errors = {}
  const trimmedAuthor = author.trim()
  const trimmedComment = comment.trim()

  if (trimmedAuthor && trimmedAuthor.length < 2) {
    errors.author = 'Enter at least 2 characters, or leave this field blank to post as Guest.'
  } else if (trimmedAuthor.length > REVIEW_AUTHOR_MAX_LENGTH) {
    errors.author = `Your name must be ${REVIEW_AUTHOR_MAX_LENGTH} characters or fewer.`
  }

  if (!trimmedComment) {
    errors.comment = 'Write a review before submitting.'
  } else if (trimmedComment.length < REVIEW_MIN_LENGTH) {
    errors.comment = `Your review must be at least ${REVIEW_MIN_LENGTH} characters.`
  } else if (trimmedComment.length > REVIEW_MAX_LENGTH) {
    errors.comment = `Your review must be ${REVIEW_MAX_LENGTH} characters or fewer.`
  }

  return errors
}

function useReviewForm() {
  const context = React.useContext(ReviewFormContext)
  if (!context) {
    throw new Error('ReviewForm components must be used inside ReviewForm')
  }
  return context
}

function ReviewFormRoot({ onSubmitReview, children }) {
  const [author, setAuthor] = React.useState('')
  const [rating, setRating] = React.useState(5)
  const [comment, setComment] = React.useState('')
  const [touched, setTouched] = React.useState({ author: false, comment: false })
  const [success, setSuccess] = React.useState('')
  const errors = validateReview(author, comment)
  const isValid = Object.keys(errors).length === 0

  function handleSubmit(event) {
    event.preventDefault()
    const currentErrors = validateReview(author, comment)
    setTouched({ author: true, comment: true })
    if (Object.keys(currentErrors).length > 0) return

    onSubmitReview({
      author: author.trim() || 'Guest',
      rating,
      comment: comment.trim(),
    })
    setAuthor('')
    setRating(5)
    setComment('')
    setTouched({ author: false, comment: false })
    setSuccess('Your review was saved.')
  }

  const value = {
    author,
    setAuthor,
    rating,
    setRating,
    comment,
    setComment,
    touched,
    setTouched,
    errors,
    isValid,
    success,
    setSuccess,
  }

  return (
    <ReviewFormContext.Provider value={value}>
      <form className="review-form" noValidate onSubmit={handleSubmit}>
        {children}
      </form>
    </ReviewFormContext.Provider>
  )
}

function AuthorField() {
  const { author, setAuthor, touched, setTouched, errors, setSuccess } = useReviewForm()

  return (
    <div className="review-field">
      <label htmlFor="review-author">Your name (optional)</label>
      <input
        id="review-author"
        type="text"
        placeholder="Guest"
        aria-invalid={Boolean(errors.author && touched.author)}
        aria-describedby={errors.author && touched.author ? 'review-author-error' : undefined}
        value={author}
        onBlur={() => setTouched((current) => ({ ...current, author: true }))}
        onChange={(event) => {
          setAuthor(event.target.value)
          setSuccess('')
        }}
      />
      {errors.author && touched.author && (
        <span className="review-field-error" id="review-author-error">
          {errors.author}
        </span>
      )}
    </div>
  )
}

function RatingField() {
  const { rating, setRating } = useReviewForm()

  return (
    <div className="review-field">
      <span>Rating</span>
      <div className="star-selector" role="group" aria-label="Select star rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            className={`star-button${star <= rating ? ' active' : ''}`}
            aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
            aria-pressed={star <= rating}
            onClick={() => setRating(star)}
          >
            <StarIcon />
          </button>
        ))}
      </div>
    </div>
  )
}

function CommentField() {
  const { comment, setComment, touched, setTouched, errors, setSuccess } = useReviewForm()

  return (
    <div className="review-field">
      <label htmlFor="review-comment">Your review</label>
      <textarea
        id="review-comment"
        rows={3}
        placeholder="Share how this dish turned out or any tips..."
        value={comment}
        aria-required="true"
        aria-invalid={Boolean(errors.comment && touched.comment)}
        aria-describedby={errors.comment && touched.comment ? 'review-comment-error' : undefined}
        onBlur={() => setTouched((current) => ({ ...current, comment: true }))}
        onChange={(event) => {
          setComment(event.target.value)
          setSuccess('')
        }}
      />
      {errors.comment && touched.comment && (
        <span className="review-field-error" id="review-comment-error">
          {errors.comment}
        </span>
      )}
    </div>
  )
}

function SuccessMessage() {
  const { success } = useReviewForm()
  if (!success) return null

  return (
    <p className="review-success" role="status" aria-live="polite">
      {success}
    </p>
  )
}

function SubmitButton({ children = 'Post Review' }) {
  const { isValid } = useReviewForm()
  return (
    <button className="primary-button" type="submit" disabled={!isValid}>
      {children}
    </button>
  )
}

const ReviewForm = Object.assign(ReviewFormRoot, {
  Author: AuthorField,
  Rating: RatingField,
  Comment: CommentField,
  Success: SuccessMessage,
  Submit: SubmitButton,
})

export default ReviewForm
