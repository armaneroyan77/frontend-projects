import { useEffect, useState } from "react";
import { AddUser } from "./components/AddUser";
import { UsersIcon } from "./components/Icons";
import { Stats } from "./components/Stats";
import { UserList } from "./components/UserList";
import type { User } from "./helpers/types";
import { Http } from "./helpers/api";

export default function App() {
  const [users, setUsers] = useState<User[]>([])
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading")

  const fetchUsers = async () => {
    const response = await Http.get<User[]>("/employees")
    setUsers(response.data)
    setStatus("ready")
  }

  const handleUpdate = (updatedUser: User) => {
    setUsers(prev => prev.map(user => user.id === updatedUser.id ? updatedUser : user))
  }

  useEffect(() => {
    fetchUsers().catch(() => setStatus("error"))
  }, [])
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-white">
            <UsersIcon className="size-5" />
          </span>
          <span className="font-semibold tracking-tight">User Management</span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Employees</h1>
          <a href="#add-user" className="btn btn-primary lg:hidden">Add user</a>
        </div>
        <p className="mt-1.5 mb-6 text-muted lg:mb-8">Add people to your team and keep their details up to date.</p>

        {status === "ready" && <Stats users={users} />}

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_23rem]">
          <UserList users={users} status={status} onUpdate={handleUpdate} onRefetch={fetchUsers} />
          <AddUser onRefetch={fetchUsers} />
        </div>
      </main>
    </div>
  )
}
