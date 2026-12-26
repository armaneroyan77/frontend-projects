import type React from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import Modal from 'react-modal'
import type { User } from '../helpers/types'
import { Http } from '../helpers/api'
import { Avatar } from './Avatar'
import { Field } from './Field'
import { CloseIcon } from './Icons'

type UserForm = Omit<User, 'id'>

type Props = {
    user: User
    onClose: () => void
    onUpdate: (user: User) => void
}
export const EditUser:React.FC<Props> = ({user, onClose, onUpdate}) => {
    const {register, handleSubmit, setError, formState: { errors, isSubmitting }} = useForm<UserForm>({
        defaultValues: { name: user.name, surname: user.surname, salary: user.salary }
    })
    const updateUser: SubmitHandler<UserForm> = (data) => {
        return Http
            .patch<User>(`/employees/${user.id}`, data)
            .then(response => {
                onUpdate(response.data)
                onClose()
            })
            .catch(() => setError("root", { message: "Something went wrong, please try again" }))
    }
    return (
        <Modal
            isOpen={true}
            onRequestClose={onClose}
            // aria-modal already isolates the dialog; ariaHideApp leaves the page hidden under StrictMode
            ariaHideApp={false}
            shouldCloseOnOverlayClick={false}
            aria={{ labelledby: "edit-user-title" }}
            overlayClassName="dialog-overlay"
            className="dialog max-w-lg"
        >
            <button
                onClick={onClose}
                type="button"
                aria-label="Close"
                className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-lg text-muted transition duration-150 hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
            >
                <CloseIcon className="size-5" />
            </button>
            <div className="flex items-center gap-3 pr-10">
                <Avatar user={user} />
                <div className="min-w-0">
                    <h2 id="edit-user-title" className="text-lg font-semibold tracking-tight">Edit user</h2>
                    <p className="text-sm text-muted wrap-anywhere">{user.name} {user.surname}, ID {user.id}</p>
                </div>
            </div>
            <form onSubmit={handleSubmit(updateUser)} noValidate className="mt-6 space-y-4">
                {errors.root && <p role="alert" className="rounded-lg bg-danger-soft px-3.5 py-2.5 text-sm text-danger-dark">{errors.root.message}</p>}
                <Field
                    {...register("name", { required: "please fill your name" })}
                    id="edit-name"
                    label="Name"
                    error={errors.name?.message}
                />
                <Field
                    {...register("surname", { required: "please fill your surname" })}
                    id="edit-surname"
                    label="Surname"
                    error={errors.surname?.message}
                />
                <Field
                    {...register("salary", {
                        required: "please fill your salary",
                        pattern: { value: /^[0-9]+$/, message: "salary must be a number" },
                        min: { value: 60000, message: "Salary must be at least 60.000 AMD" },
                        setValueAs: (v) => /^[0-9]+$/.test(v) ? Number(v) : v
                    })}
                    id="edit-salary"
                    label="Salary"
                    suffix="AMD"
                    inputMode="numeric"
                    error={errors.salary?.message}
                />
                <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
                    <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="btn btn-primary">Save changes</button>
                </div>
            </form>
        </Modal>
    )
}
