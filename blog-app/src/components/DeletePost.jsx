import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { deletePost } from '../api'
import { forgetMyPost } from '../myPosts'
import { ErrorMessage } from './Messages'

function DeletePost({ post }) {
  const dialogRef = useRef(null)
  const navigate = useNavigate()
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  const open = () => {
    setError('')
    dialogRef.current.showModal()
  }

  const confirm = async () => {
    setError('')
    setIsDeleting(true)
    try {
      await deletePost(post.id)
    } catch (err) {
      // 404 means the post is already gone, which is what we want
      if (err.response?.status !== 404) {
        setError('Could not delete the post. Please try again.')
        setIsDeleting(false)
        return
      }
    }
    forgetMyPost(post.id)
    navigate('/', { replace: true, viewTransition: true })
  }

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="flex cursor-pointer items-center gap-2 rounded-full bg-ink px-4 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="size-5"
        >
          <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />
        </svg>
        Delete
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="delete-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-4xl bg-panel p-6 text-white backdrop:bg-ink/80 backdrop:backdrop-blur-sm motion-safe:open:animate-rise sm:p-9"
      >
        <h2
          id="delete-title"
          className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          Delete this post?
        </h2>
        <p className="mt-4 mb-8 text-lg break-words text-muted">
          “{post.title}” and all its comments will be deleted. You cannot undo this.
        </p>
        {error && (
          <div className="mb-6">
            <ErrorMessage>{error}</ErrorMessage>
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            disabled={isDeleting}
            className="cursor-pointer rounded-full bg-white/10 px-6 py-3.5 font-semibold transition-colors hover:bg-white/20 focus-visible:outline-3 focus-visible:outline-white disabled:opacity-60"
          >
            Keep post
          </button>
          <button
            type="button"
            onClick={confirm}
            disabled={isDeleting}
            className="cursor-pointer rounded-full bg-tangerine px-6 py-3.5 font-bold text-ink transition-colors hover:bg-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? 'Deleting...' : 'Yes, delete'}
          </button>
        </div>
      </dialog>
    </>
  )
}

export default DeletePost
