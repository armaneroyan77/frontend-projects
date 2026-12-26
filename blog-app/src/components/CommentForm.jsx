import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { addComment } from '../api'
import { required } from '../validation'
import FormField from './FormField'
import { ErrorMessage } from './Messages'
import SubmitButton from './SubmitButton'

function CommentForm({ postId, onAdded }) {
  const [requestError, setRequestError] = useState('')
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { username: '', comment: '' } })

  const onSubmit = async ({ username, comment }) => {
    setRequestError('')
    try {
      const newComment = await addComment({
        postId,
        username: username.trim(),
        comment: comment.trim(),
      })
      onAdded(newComment)
      reset()
    } catch {
      setRequestError('Could not add the comment. Please try again.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6 self-start rounded-4xl bg-panel p-6 sm:p-9">
      <FormField
        label="Username"
        error={errors.username}
        registration={register('username', required('Username'))}
      />
      <FormField
        label="Comment"
        multiline
        error={errors.comment}
        registration={register('comment', required('Comment'))}
      />
      {requestError && <ErrorMessage>{requestError}</ErrorMessage>}
      <SubmitButton isSubmitting={isSubmitting}>Add comment</SubmitButton>
    </form>
  )
}

export default CommentForm
