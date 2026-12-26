import { useForm, type SubmitHandler } from "react-hook-form"
import type { User } from "../helpers/types"
import { Http } from "../helpers/api"
import { Field } from "./Field"

type UserForm = Omit<User, 'id'>
type Props = {
    onRefetch: () => Promise<void>
}

export const AddUser:React.FC<Props> = ({onRefetch}) => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm<UserForm>()

    const handleRequest: SubmitHandler<UserForm> = (data) => {
        Http
            .post("/employees", data)
            .then(() => {
                onRefetch()
                reset()
            })
    }
    return (
        <section id="add-user" aria-labelledby="add-user-title" className="card scroll-mt-6 p-5 sm:p-6 lg:sticky lg:top-6">
            <h2 id="add-user-title" className="text-base font-semibold">Add user</h2>
            <p className="mt-1 text-sm text-muted">New users appear in the list right away.</p>
            <form onSubmit={handleSubmit(handleRequest)} noValidate className="mt-6 space-y-4">
                <Field
                    {...register("name", { required: "please fill your name" })}
                    id="add-name"
                    label="Name"
                    error={errors.name?.message}
                />
                <Field
                    {...register("surname", { required: "please fill your surname" })}
                    id="add-surname"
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
                    id="add-salary"
                    label="Salary"
                    suffix="AMD"
                    inputMode="numeric"
                    error={errors.salary?.message}
                />
                <button type="submit" className="btn btn-primary mt-2 w-full">Add user</button>
            </form>
        </section>
    )
}
