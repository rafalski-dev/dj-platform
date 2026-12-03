import { Required } from "@/components/shared/form/required";
import { Field, FieldError, FieldLabel } from "@/components/ui/shadcn/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/shadcn/select";
import { cn } from "@/lib/utils";
import { type Control, FieldValues, Path, useController } from "react-hook-form";

type ControlledSelectProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  items: { value: string; label: string }[];
  label?: string;
  placeholder?: string;
  required?: boolean;
  width?: string;
};

export function ControlledSelect<T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  items,
  required,
  width,
}: ControlledSelectProps<T>) {
  const {
    field,
    fieldState: { invalid, error },
  } = useController({ name, control });

  return (
    <Field data-invalid={invalid} className={cn("", width)}>
      <FieldLabel htmlFor={field.name}>
        {label}
        {required && <Required />}
      </FieldLabel>
      <Select
        name={field.name}
        value={field.value ?? ""}
        onValueChange={(item) => {
          field.onBlur();
          field.onChange(item);
        }}
        inputRef={field.ref}
        items={items}
      >
        <SelectTrigger aria-invalid={invalid} id={field.name}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        {/* open below the trigger like a dropdown – the default lays the selected option over the
            trigger, which pushes the list up and cuts options off near the top of the screen */}
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup>
            {items.map(({ value, label }) => {
              return (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              );
            })}
          </SelectGroup>
        </SelectContent>
      </Select>
      {invalid && <FieldError>{error?.message}</FieldError>}
    </Field>
  );
}
