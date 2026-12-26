import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

function NotFound() {
  return (
    <>
      <PageTitle>Page not found</PageTitle>
      <Link to="/" className="text-lg font-semibold text-lime underline underline-offset-4">
        Back to all posts
      </Link>
    </>
  )
}

export default NotFound
