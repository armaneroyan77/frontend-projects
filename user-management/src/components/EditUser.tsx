import type React from 'react'
import { useForm, type SubmitHandler } from 'react-hook-form'
import Modal from 'react-modal'
import type { User } from '../helpers/types'
import { Http } from '../helpers/api'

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
        <div>
            <Modal
                isOpen={true}
                overlayClassName="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 p-4 backdrop-blur-sm"
                className="relative w-full max-w-lg rounded-2xl border border-indigo-500/30 bg-linear-to-br from-indigo-950 via-gray-900 to-pink-950 p-8 text-white shadow-2xl shadow-indigo-950 outline-none"
            >
                <button
                    onClick={onClose}
                    type="button"
                    aria-label="Close"
                    className="absolute top-4 right-4 flex size-8 cursor-pointer items-center justify-center rounded-lg text-xl leading-none text-gray-400 transition hover:bg-pink-600 hover:text-white focus-visible:outline-2 focus-visible:outline-pink-400 active:scale-95"
                >
                    &times;
                </button>
                <h1 className="bg-linear-to-r from-indigo-400 to-pink-400 bg-clip-text pr-8 text-2xl font-semibold tracking-tight text-transparent">
                    Edit User {user.id}
                </h1>
                <p className="mt-2 text-sm text-gray-400">Update the details below and save your changes.</p>
                <form onSubmit={handleSubmit(updateUser)} className="mt-8 space-y-5">
                    {errors.name && <p className="text-red-400">{errors.name.message}</p>}
                    {errors.surname && <p className="text-red-400">{errors.surname.message}</p>}
                    {errors.salary && <p className="text-red-400">{errors.salary.message}</p>}
                    {errors.root && <p className="text-red-400">{errors.root.message}</p>}
                    <div className="group">
                        <label htmlFor="edit-name" className="mb-2 block text-sm font-medium capitalize text-gray-400 transition-colors group-focus-within:text-pink-400">name</label>
                        <input
                            {...register("name", { required: "please fill your name" })}
                            id="edit-name"
                            className="w-full rounded-lg border border-white/10 bg-gray-950/50 px-4 py-2.5 text-white outline-none transition hover:border-white/20 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                        />
                    </div>
                    <div className="group">
                        <label htmlFor="edit-surname" className="mb-2 block text-sm font-medium capitalize text-gray-400 transition-colors group-focus-within:text-pink-400">surname</label>
                        <input
                            {...register("surname", { required: "please fill your surname" })}
                            id="edit-surname"
                            className="w-full rounded-lg border border-white/10 bg-gray-950/50 px-4 py-2.5 text-white outline-none transition hover:border-white/20 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                        />
                    </div>
                    <div className="group">
                        <label htmlFor="edit-salary" className="mb-2 block text-sm font-medium capitalize text-gray-400 transition-colors group-focus-within:text-pink-400">salary</label>
                        <input
                            {...register("salary", {
                                required: "please fill your salary",
                                pattern: { value: /^[0-9]+$/, message: "salary must be a number" },
                                min: { value: 60000, message: "Salary must be at least 60.000 AMD" },
                                setValueAs: (v) => /^[0-9]+$/.test(v) ? Number(v) : v
                            })}
                            id="edit-salary"
                            inputMode="numeric"
                            className="w-full rounded-lg border border-white/10 bg-gray-950/50 px-4 py-2.5 text-white outline-none transition hover:border-white/20 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="disabled:cursor-not-allowed disabled:opacity-50 mt-3 w-full cursor-pointer rounded-lg bg-linear-to-r from-indigo-600 to-pink-600 px-4 py-2.5 font-semibold capitalize text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400 active:scale-[0.98]"
                    >
                        save
                    </button>
                </form>
            </Modal>
        </div>
    )
}
