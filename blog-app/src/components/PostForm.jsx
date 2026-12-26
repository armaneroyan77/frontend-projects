import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { required } from '../validation'
import FormField from './FormField'
import { ErrorMessage } from './Messages'
import PostPreview from './PostPreview'
import SubmitButton from './SubmitButton'

const emptyPost = { title: '', content: '' }

// Used for both adding and editing. `onSave` sends the request and returns the saved post.
function PostForm({ post = emptyPost, theme, onSave, submitLabel, replace = false, children }) {
  const navigate = useNavigate()
  const [requestError, setRequestError] = useState('')
  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { title: post.title, content: post.content } })

  const onSubmit = async ({ title, content }) => {
    setRequestError('')
    try {
      const savedPost = await onSave({ title: title.trim(), content: content.trim() })
      navigate(`/posts/${savedPost.id}`, {
        state: { post: savedPost },
        viewTransition: true,
        replace,
      })
    } catch {
      setRequestError('Could not save the post. Please try again.')
    }
  }

  return (
    <div className="grid gap-5 motion-safe:animate-rise lg:grid-cols-2">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="min-w-0 space-y-7 rounded-4xl bg-panel p-6 sm:p-9"
      >
        <FormField
          label="Title"
          large
          error={errors.title}
          registration={register('title', required('Title'))}
        />
        <FormField
          label="Content"
          multiline
          rows={8}
          error={errors.content}
          registration={register('content', required('Content'))}
        />
        {requestError && <ErrorMessage>{requestError}</ErrorMessage>}
        <div className="flex flex-wrap items-center gap-3">
          <SubmitButton isSubmitting={isSubmitting}>{submitLabel}</SubmitButton>
          {children}
        </div>
      </form>
      <PostPreview control={control} theme={theme} />
    </div>
  )
}

export default PostForm
