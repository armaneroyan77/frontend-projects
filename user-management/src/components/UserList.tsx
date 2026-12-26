import { useState } from "react"
import { formatNumber } from "../helpers/format"
import type { User } from "../helpers/types"
import { Avatar } from "./Avatar"
import { DeleteUser } from "./DeleteUser"
import { EditUser } from "./EditUser"
import { EditIcon, TrashIcon } from "./Icons"
import { SalaryBadge } from "./SalaryBadge"

type Props = {
    users: User[]
    status: "loading" | "ready" | "error"
    onUpdate: (user: User) => void
    onRefetch: () => Promise<void>
}

const actionButton = "inline-flex size-10 items-center justify-center gap-1.5 rounded-lg text-sm font-medium text-muted transition duration-150 focus-visible:outline-2 xl:w-auto xl:px-3"

export const UserList: React.FC<Props> = ({ users, status, onUpdate, onRefetch }) => {

    const [selectedUser, setSelectedUser] = useState<User | null>(null)
    const [userToDelete, setUserToDelete] = useState<User | null>(null)

    return (
        <section aria-labelledby="user-list-title" className="card min-w-0 overflow-hidden">
            <h2 id="user-list-title" className="px-4 py-5 text-base font-semibold sm:px-6">User list</h2>

            {status === "loading" && <p className="border-t border-line px-6 py-16 text-center text-sm text-muted">Loading users…</p>}

            {status === "error" &&
                <div role="alert" className="border-t border-line px-6 py-16 text-center">
                    <p className="font-medium">Couldn't load users</p>
                    <p className="mt-1 text-sm text-muted">Check that the server is running, then reload the page.</p>
                </div>}

            {status === "ready" && users.length === 0 &&
                <div className="border-t border-line px-6 py-16 text-center">
                    <p className="font-medium">No users yet</p>
                    <p className="mt-1 text-sm text-muted">Use the form to add your first team member.</p>
                </div>}

            {status === "ready" && users.length > 0 &&
                <table className="w-full text-left text-sm">
                    <thead className="border-y border-line bg-canvas/60 text-xs text-muted">
                        <tr>
                            <th scope="col" className="py-3 pr-3 pl-4 font-medium sm:pl-6">Employee</th>
                            <th scope="col" className="hidden px-3 py-3 font-medium md:table-cell">Pay band</th>
                            <th scope="col" className="hidden px-3 py-3 text-right font-medium sm:table-cell">Salary</th>
                            <th scope="col" className="py-3 pr-4 pl-3 text-right font-medium sm:pr-6">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                        {
                            users.map(user =>
                                <tr key={user.id} className="transition-colors duration-150 hover:bg-canvas/60">
                                    <td className="py-3 pr-3 pl-4 sm:pl-6">
                                        <div className="flex items-center gap-3">
                                            <Avatar user={user} />
                                            <div className="min-w-0">
                                                <p className="font-medium wrap-anywhere">{user.name} {user.surname}</p>
                                                <p className="mt-0.5 hidden text-xs text-muted sm:block">ID {user.id}</p>
                                                <p className="mt-0.5 text-xs text-muted tabular-nums sm:hidden">{formatNumber(user.salary)} AMD</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="hidden px-3 py-3 md:table-cell"><SalaryBadge salary={user.salary} /></td>
                                    <td className="hidden px-3 py-3 text-right font-medium whitespace-nowrap tabular-nums sm:table-cell">
                                        {formatNumber(user.salary)} <span className="text-xs font-normal text-muted">AMD</span>
                                    </td>
                                    <td className="py-3 pr-2 pl-3 sm:pr-4">
                                        <div className="flex justify-end gap-1">
                                            <button
                                                type="button"
                                                onClick={() => setSelectedUser(user)}
                                                aria-label={`Edit ${user.name} ${user.surname}`}
                                                className={`${actionButton} hover:bg-brand-soft hover:text-brand-dark focus-visible:outline-brand`}
                                            >
                                                <EditIcon />
                                                <span className="hidden xl:inline">Edit</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setUserToDelete(user)}
                                                aria-label={`Delete ${user.name} ${user.surname}`}
                                                className={`${actionButton} hover:bg-danger-soft hover:text-danger focus-visible:outline-danger`}
                                            >
                                                <TrashIcon />
                                                <span className="hidden xl:inline">Delete</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>}

            {selectedUser &&

                <EditUser
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                    onUpdate={onUpdate}
                />}

            {userToDelete &&

                <DeleteUser
                    user={userToDelete}
                    onClose={() => setUserToDelete(null)}
                    onRefetch={onRefetch}
                />}
        </section>
    )
}
