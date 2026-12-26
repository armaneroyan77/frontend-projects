import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getPost, updatePost } from '../api'
import { ErrorMessage, Loading } from '../components/Messages'
import PageTitle from '../components/PageTitle'
import PostForm from '../components/PostForm'
import { isMyPost } from '../myPosts'
import { getPostTheme } from '../postTheme'

function EditPost() {
  const { id } = useParams()

  return (
    <>
      <PageTitle>Edit post</PageTitle>
      {isMyPost(id) ? (
        <EditForm key={id} id={id} />
      ) : (
        <ErrorMessage>You can edit only your own posts.</ErrorMessage>
      )}
    </>
  )
}

function EditForm({ id }) {
  // The post page passes the post along, so usually there is nothing to load
  const passedPost = useLocation().state?.post ?? null
  const [post, setPost] = useState(passedPost)
  const [error, setError] = useState('')

  useEffect(() => {
    if (passedPost) return
    const controller = new AbortController()

    getPost(id, controller.signal)
      .then(setPost)
      .catch((err) => {
        if (controller.signal.aborted) return
        setError(
          err.response?.status === 404
            ? 'Post not found.'
            : 'Could not load the post. Is JSON Server running?',
        )
      })

    return () => controller.abort()
  }, [id, passedPost])

  if (error) return <ErrorMessage>{error}</ErrorMessage>
  if (!post) return <Loading>Loading post...</Loading>

  return (
    <PostForm
      post={post}
      theme={getPostTheme(id)}
      onSave={(values) => updatePost(id, values)}
      submitLabel="Save changes"
      replace
    >
      <Link
        to={`/posts/${id}`}
        state={{ post }}
        replace
        viewTransition
        className="rounded-full px-6 py-4 font-semibold transition-colors hover:bg-white/15 focus-visible:outline-3 focus-visible:outline-white"
      >
        Cancel
      </Link>
    </PostForm>
  )
}

export default EditPost
