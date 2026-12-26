import { useWatch } from 'react-hook-form'
import { getPostScene } from '../postScene'
import PostScene from './PostScene'

// A new post gets its real colors after saving, when it has an id
const defaultTheme = { tile: 'bg-violet', scene: 'text-lime' }

// Shows the post while it is being typed. It repeats the form, so screen readers skip it.
// It shares its transition name with the post page and grows into it after saving.
function PostPreview({ control, theme = defaultTheme }) {
  const [title, content] = useWatch({ control, name: ['title', 'content'] })
  const post = { title, content }

  return (
    <div
      aria-hidden="true"
      className={`relative isolate flex min-h-104 flex-col overflow-hidden rounded-4xl p-6 pb-60 text-ink [view-transition-name:post] sm:p-9 sm:pb-72 lg:min-h-full ${theme.tile}`}
    >
      <p
        className={`line-clamp-4 font-display text-3xl leading-[1.1] font-extrabold tracking-tight break-words sm:text-5xl ${
          title.trim() ? '' : 'opacity-60'
        }`}
      >
        {title.trim() || 'Your next big story'}
      </p>
      <p
        className={`mt-5 line-clamp-5 text-lg leading-snug font-medium break-words whitespace-pre-wrap ${
          content.trim() ? '' : 'opacity-75'
        }`}
      >
        {content.trim() || 'Start typing and watch it come alive.'}
      </p>
      {/* A new key replays the entrance when the topic changes */}
      <PostScene
        key={getPostScene(post)}
        post={post}
        className={`right-6 bottom-6 -z-10 size-48 motion-safe:animate-pop sm:right-9 sm:bottom-8 sm:size-60 ${theme.scene}`}
      />
    </div>
  )
}

export default PostPreview
