import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getComments, getPost } from '../api'
import CommentForm from '../components/CommentForm'
import DeletePost from '../components/DeletePost'
import { ErrorMessage, Loading } from '../components/Messages'
import PostScene from '../components/PostScene'
import { isMyPost } from '../myPosts'
import { getPostTheme } from '../postTheme'

function PostDetails() {
  const { id } = useParams()
  // The key gives every post its own fresh state
  return <Post key={id} id={id} />
}

function Post({ id }) {
  // The home page passes the post along, so it can be shown before the request ends
  const passedPost = useLocation().state?.post ?? null
  const [post, setPost] = useState(passedPost)
  const [comments, setComments] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    Promise.all([getPost(id, signal), getComments(id, signal)])
      .then(([postData, commentsData]) => {
        setPost(postData)
        setComments(commentsData)
      })
      .catch((err) => {
        if (signal.aborted) return
        setError(
          err.response?.status === 404
            ? 'Post not found.'
            : 'Could not load the post. Is JSON Server running?',
        )
      })

    return () => controller.abort()
  }, [id])

  if (error) return <ErrorMessage>{error}</ErrorMessage>
  if (!post) return <Loading>Loading post...</Loading>

  const { tile, scene } = getPostTheme(id)

  return (
    <>
      <article
        className={`relative isolate overflow-hidden rounded-4xl px-6 pt-10 pb-52 text-ink [view-transition-name:post] sm:px-12 sm:pt-16 sm:pb-64 ${tile} ${
          passedPost ? '' : 'motion-safe:animate-rise'
        }`}
      >
        <PostScene
          post={post}
          className={`right-5 bottom-5 -z-10 size-44 sm:right-10 sm:bottom-8 sm:size-72 ${scene}`}
        />
        <h1 className="font-display text-4xl leading-[1.05] font-black tracking-tighter break-words sm:text-7xl">
          {post.title}
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed font-medium break-words whitespace-pre-wrap">
          {post.content}
        </p>
        {isMyPost(id) && (
          <div className="absolute bottom-6 left-6 flex flex-col items-start gap-2 sm:bottom-12 sm:left-12 sm:flex-row">
            <Link
              to={`/posts/${id}/edit`}
              state={{ post }}
              viewTransition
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
                <path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4" />
              </svg>
              Edit
            </Link>
            <DeletePost post={post} />
          </div>
        )}
      </article>

      <section className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <h2 className="mb-6 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Comments
          </h2>
          {!comments && <Loading>Loading comments...</Loading>}
          {comments?.length === 0 && (
            <p className="text-lg text-muted">No comments yet.</p>
          )}
          {comments?.length > 0 && (
            <ul className="space-y-6">
              {comments.map((item) => (
                <li key={item.id} className="flex gap-4 motion-safe:animate-rise">
                  <span
                    aria-hidden="true"
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-extrabold text-ink uppercase ${getPostTheme(item.username).tile}`}
                  >
                    {item.username.charAt(0)}
                  </span>
                  <div className="min-w-0 rounded-3xl rounded-tl-md bg-panel px-5 py-4">
                    <p className="font-bold break-words">{item.username}</p>
                    <p className="mt-1 text-lg leading-relaxed break-words whitespace-pre-wrap text-white/90">
                      {item.comment}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <CommentForm
          postId={id}
          onAdded={(newComment) => setComments((prev) => [...(prev ?? []), newComment])}
        />
      </section>
    </>
  )
}

export default PostDetails
