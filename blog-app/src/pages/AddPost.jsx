import { addPost } from '../api'
import PageTitle from '../components/PageTitle'
import PostForm from '../components/PostForm'
import { rememberMyPost } from '../myPosts'

function AddPost() {
  const saveNewPost = async (values) => {
    const newPost = await addPost(values)
    rememberMyPost(newPost.id)
    return newPost
  }

  return (
    <>
      <PageTitle>Add post</PageTitle>
      <PostForm onSave={saveNewPost} submitLabel="Save post" />
    </>
  )
}

export default AddPost
