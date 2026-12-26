import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from 'react-router-dom'
import Layout from './components/Layout'
import AddPost from './pages/AddPost'
import EditPost from './pages/EditPost'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import PostDetails from './pages/PostDetails'

// This router type is needed for the viewTransition animations between pages
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/posts/:id" element={<PostDetails />} />
      <Route path="/posts/:id/edit" element={<EditPost />} />
      <Route path="/add-post" element={<AddPost />} />
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
)

function App() {
  return <RouterProvider router={router} />
}

export default App
