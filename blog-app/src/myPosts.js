// The blog has no login, so this browser remembers the ids of the posts it created
const KEY = 'myPosts'

const readIds = () => {
  try {
    const ids = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(ids) ? ids : []
  } catch {
    return []
  }
}

const saveIds = (ids) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids))
  } catch {
    // Storage can be blocked; the post is still saved on the server
  }
}

export const isMyPost = (id) => readIds().includes(id)
export const rememberMyPost = (id) => saveIds([...readIds(), id])
export const forgetMyPost = (id) => saveIds(readIds().filter((item) => item !== id))
