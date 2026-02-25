import { useId } from "react"
import { Input } from "@/shared/ui/input"
import { Field, FieldLabel, FieldError } from "@/shared/ui/field"

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const TextField = ({ label, error, ...props }: TextFieldProps) => {
  const id = useId()

  return (
    <Field>
      {label && <FieldLabel htmlFor={id}>{label}</FieldLabel>}
      <Input id={id} {...props} />
      {error && <FieldError>{error}</FieldError>}
    </Field>
  )
}
