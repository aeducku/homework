export default function FormField({
  label,
  type = "text",
  name,
  placeholder,
  register,
  error,
  validation
}) {
  return (
    <div className="form__group">
      <label className="form__label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        type={type}
        placeholder={placeholder}
        className={`form__input ${error ? "form__input--error" : ""}`}
        {...register(name, validation)}
      />
      {error && <p className="form__error">{error.message}</p>}
    </div>
  )
}