import { useState } from 'react'
import Modal from 'react-modal'
import type { User } from '../helpers/types'
import { Http } from '../helpers/api'
import { TrashIcon } from './Icons'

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
            // aria-modal already isolates the dialog; ariaHideApp leaves the page hidden under StrictMode
            ariaHideApp={false}
            role="alertdialog"
            aria={{ labelledby: "delete-user-title", describedby: "delete-user-text" }}
            overlayClassName="dialog-overlay"
            className="dialog max-w-md"
        >
            <span className="flex size-11 items-center justify-center rounded-full bg-danger-soft text-danger">
                <TrashIcon className="size-5" />
            </span>
            <h2 id="delete-user-title" className="mt-4 text-lg font-semibold tracking-tight">Delete user?</h2>
            <p id="delete-user-text" className="mt-1.5 text-sm text-muted wrap-anywhere">
                <span className="font-medium text-ink">{user.name} {user.surname}</span> will be permanently removed. This can't be undone.
            </p>
            {error && <p role="alert" className="mt-4 rounded-lg bg-danger-soft px-3.5 py-2.5 text-sm text-danger-dark">{error}</p>}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                <button type="button" onClick={handleDelete} disabled={loading} className="btn btn-danger">Delete user</button>
            </div>
        </Modal>
    )
}
