import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import FormField from "./FormField"

export default function RegistrationForm({ onSuccess }) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors }
  } = useForm()

  const passwordValue = watch("password")

  const onSubmit = (data) => {
    onSuccess(data)
    toast.success("Registration completed successfully!")
    reset()
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)}>
      <FormField
        label="Name"
        name="name"
        placeholder="Enter your name"
        register={register}
        error={errors.name}
        validation={{
          required: "Name is required"
        }}
      />

      <FormField
        label="Email"
        name="email"
        type="email"
        placeholder="Enter your email"
        register={register}
        error={errors.email}
        validation={{
          required: "Email is required",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Please enter a valid email address"
          }
        }}
      />

      <FormField
        label="Password"
        name="password"
        type="password"
        placeholder="Enter your password"
        register={register}
        error={errors.password}
        validation={{
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters"
          }
        }}
      />

      <FormField
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        placeholder="Repeat your password"
        register={register}
        error={errors.confirmPassword}
        validation={{
          required: "Please confirm your password",
          validate: (value) =>
            value === passwordValue || "Passwords do not match"
        }}
      />

      <button className="form__button" type="submit">
        Register
      </button>
    </form>
  )
}