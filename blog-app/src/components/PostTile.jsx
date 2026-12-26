import { Link, useViewTransitionState } from 'react-router-dom'
import { getPostTheme } from '../postTheme'
import PostScene from './PostScene'

function PostTile({ post, featured }) {
  const { tile, scene } = getPostTheme(post.id)
  const to = `/posts/${post.id}`
  // Only the opened tile gets the shared name, so it grows into the post page
  const isOpening = useViewTransitionState(to)

  return (
    <Link
      to={to}
      state={{ post }}
      viewTransition
      style={{ viewTransitionName: isOpening ? 'post' : undefined }}
      className={`group relative isolate flex h-full flex-col overflow-hidden rounded-4xl p-6 text-ink transition-transform duration-300 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-white motion-safe:hover:scale-[1.015] sm:p-9 ${tile} ${
        featured ? 'min-h-80 sm:min-h-104' : 'min-h-72'
      }`}
    >
      <PostScene
        post={post}
        className={`right-4 bottom-4 -z-10 transition-transform duration-500 ease-out motion-safe:group-hover:scale-115 motion-safe:group-hover:-rotate-6 ${scene} ${
          featured ? 'size-44 sm:right-10 sm:bottom-8 sm:size-52 lg:size-80' : 'size-40 sm:size-44'
        }`}
      />
      <h2
        className={`line-clamp-4 font-display font-extrabold tracking-tight break-words ${
          featured
            ? 'text-3xl leading-[1.1] sm:text-6xl lg:max-w-[58%]'
            : 'text-2xl leading-tight sm:text-3xl'
        }`}
      >
        {post.title}
      </h2>
      {/* The bottom margin keeps the text above the drawing */}
      <p
        className={`mt-4 line-clamp-3 max-w-md text-lg leading-snug font-medium break-words ${
          featured ? 'mb-32 sm:mb-44 lg:mb-8' : 'mb-28 sm:mb-32'
        }`}
      >
        {post.content}
      </p>
      <span
        aria-hidden="true"
        className="mt-auto flex size-14 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:-rotate-45"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-6"
        >
          <path d="M4 12h16M13 5l7 7-7 7" />
        </svg>
      </span>
    </Link>
  )
}

export default PostTile
