import { useEffect, useState } from 'react'
import { getPosts } from '../api'
import { ErrorMessage, Loading } from '../components/Messages'
import PageTitle from '../components/PageTitle'
import PostTile from '../components/PostTile'

function Home() {
  const [posts, setPosts] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    getPosts(controller.signal)
      .then(setPosts)
      .catch(() => {
        // An aborted request means the user left the page, not a failure
        if (controller.signal.aborted) return
        setError('Could not load posts. Is JSON Server running?')
      })

    return () => controller.abort()
  }, [])

  return (
    <>
      <PageTitle>Posts</PageTitle>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {!error && !posts && <Loading>Loading posts...</Loading>}
      {posts?.length === 0 && <p className="text-xl text-muted">No posts yet.</p>}
      {posts?.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {posts.map((post, index) => (
            <li
              key={post.id}
              style={{ animationDelay: `${Math.min(index, 6) * 80}ms` }}
              className="min-w-0 motion-safe:animate-rise sm:first:col-span-2"
            >
              <PostTile post={post} featured={index === 0} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default Home
