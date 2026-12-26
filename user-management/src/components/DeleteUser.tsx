import { useState } from 'react'
import Modal from 'react-modal'
import type { User } from '../helpers/types'
import { Http } from '../helpers/api'

type Props = {
    user: User
    onClose: () => void
    onRefetch: () => Promise<void>
}
export const DeleteUser: React.FC<Props> = ({ user, onClose, onRefetch }) => {
    const [error, setError] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(false)

    const handleDelete = () => {
        setError("")
        setLoading(true)
        Http
            .delete(`/employees/${user.id}`)
            .then(() => onRefetch())
            .then(() => onClose())
            .catch(() => {
                setError("Something went wrong, please try again")
                setLoading(false)
            })
    }

    return (
        <Modal
            isOpen={true}
            onRequestClose={onClose}
            contentLabel="Delete user"
            overlayClassName="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 p-4 backdrop-blur-sm"
            className="relative w-full max-w-md rounded-2xl border border-pink-500/30 bg-linear-to-br from-indigo-950 via-gray-900 to-pink-950 p-8 text-white shadow-2xl shadow-indigo-950 outline-none"
        >
            <h1 className="text-2xl font-semibold tracking-tight text-white">Delete User</h1>
            <p className="mt-2 text-sm text-gray-400">
                Are you sure you want to delete <span className="font-medium text-white">{user.name} {user.surname}</span>?
            </p>
            {error && <p className="mt-4 text-red-400">{error}</p>}
            <div className="mt-8 flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-lg bg-gray-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 active:scale-95"
                >
                    Cancel
                </button>
                <button
                    type="button"
                    onClick={handleDelete}
                    disabled={loading}
                    className="cursor-pointer rounded-lg bg-pink-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-pink-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Delete
                </button>
            </div>
        </Modal>
    )
}
