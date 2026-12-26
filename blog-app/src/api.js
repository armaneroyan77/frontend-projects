import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:3001' })

export const getPosts = (signal) =>
  api.get('/posts', { signal }).then((res) => res.data)

export const getPost = (id, signal) =>
  api.get(`/posts/${encodeURIComponent(id)}`, { signal }).then((res) => res.data)

export const addPost = (post) => api.post('/posts', post).then((res) => res.data)

export const updatePost = (id, changes) =>
  api.patch(`/posts/${encodeURIComponent(id)}`, changes).then((res) => res.data)

export const getComments = (postId, signal) =>
  api.get('/comments', { params: { postId }, signal }).then((res) => res.data)

export const addComment = (comment) =>
  api.post('/comments', comment).then((res) => res.data)

// _dependent makes JSON Server delete the comments of the post too
export const deletePost = (id) =>
  api.delete(`/posts/${encodeURIComponent(id)}`, { params: { _dependent: 'comments' } })
