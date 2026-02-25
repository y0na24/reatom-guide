import { useId } from "react"
import { Checkbox } from "@/shared/ui/checkbox"
import { Label } from "@/shared/ui/label"

export interface CheckboxFieldProps {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export const CheckboxField = ({ label, checked, onCheckedChange }: CheckboxFieldProps) => {
  const id = useId()

  return (
    <div className="flex items-center gap-2">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(checked) => onCheckedChange(checked === true)}
      />
      <Label htmlFor={id}>{label}</Label>
    </div>
  )
}
