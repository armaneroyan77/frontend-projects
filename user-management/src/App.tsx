import { useEffect, useState } from "react";
import { AddUser } from "./components/AddUser";
import { UserList } from "./components/UserList";
import type { User } from "./helpers/types";
import { Http } from "./helpers/api";

export default function App() {
  const [users, setUsers] = useState<User[]>([])

  const fetchUsers = async () => {
    const response = await Http.get<User[]>("/employees")
    setUsers(response.data)
  }

  const handleUpdate = (updatedUser: User) => {
    setUsers(prev => prev.map(user => user.id === updatedUser.id ? updatedUser : user))
  }

  useEffect(() => {
    fetchUsers()
  }, [])
  return (
    <div className="p-6 px-12 flex gap-52 justify-center bg-gray-900 min-h-screen text-white">
      <UserList users={users} onUpdate={handleUpdate} onRefetch={fetchUsers} />
      <AddUser onRefetch={fetchUsers} />
    </div>
  )
}