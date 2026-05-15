"use client";

import { Controller, Control, FieldValues, Path } from "react-hook-form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup } from "@/components/ui/radio-group";

import Image from "next/image";
import dynamic from "next/dynamic";

import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "react-phone-number-input/style.css";

const PhoneInput = dynamic(() => import("react-phone-number-input"), {
  ssr: false,
});

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: string;
  label?: string;
  placeholder?: string;
  children?: React.ReactNode;
  date?: Date;
  fieldType?:
    | "input"
    | "phone"
    | "textarea"
    | "checkbox"
    | "select"
    | "datepicker"
    | "radio"
    | "skeleton";
  iconSrc?: string;
  iconAlt?: string;
  disabled?: boolean;
  dateFormat?: string;
  showTimeSelect?: boolean;
};

export default function CustomFormField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  children,
  fieldType = "input",
  iconSrc,
  iconAlt,
  disabled,
  showTimeSelect,
  dateFormat,
}: Props<T>) {
  switch (fieldType) {
    case "input":
      return (
        <Controller
          control={control}
          name={name as Path<T>}
          render={({ field, fieldState }) => (
            <div className="flex flex-col flex-1 gap-2">
              {label && <label>{label}</label>}

              <div className="relative">
                {iconSrc && (
                  <Image
                    src={iconSrc}
                    alt={iconAlt || "icon"}
                    width={20}
                    height={20}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                  />
                )}

                <Input
                  placeholder={placeholder}
                  className={iconSrc ? "pl-10" : ""}
                  disabled={disabled}
                  {...field}
                />
              </div>

              {fieldState.error && (
                <p className="text-sm text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      );

    case "phone":
      return (
        <Controller
          control={control}
          name={name as Path<T>}
          render={({ field, fieldState }) => (
            <div className="flex flex-col flex-1 gap-2">
              {label && <label>{label}</label>}

              <PhoneInput
                defaultCountry="US"
                placeholder={placeholder}
                value={field.value}
                onChange={(value) => field.onChange(value ?? "")}
                disabled={disabled}
              />

              {fieldState.error && (
                <p className="text-sm text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      );

    case "textarea":
      return (
        <Controller
          control={control}
          name={name as Path<T>}
          render={({ field, fieldState }) => (
            <div className="flex flex-col flex-1 gap-2 min-w-0">
              {label && <label>{label}</label>}

              <Textarea
                placeholder={placeholder}
                disabled={disabled}
                className="h-16 resize-none overflow-y-auto"
                {...field}
              />

              {fieldState.error && (
                <p className="text-sm text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      );

    case "checkbox":
      return (
        <Controller
          control={control}
          name={name as Path<T>}
          render={({ field, fieldState }) => (
            <div className="flex flex-col flex-1 gap-2">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={disabled}
                />

                {label && <label>{label}</label>}
              </div>

              {fieldState.error && (
                <p className="text-sm text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      );

    case "datepicker":
      return (
        <Controller
          control={control}
          name={name as Path<T>}
          render={({ field, fieldState }) => (
            <div className="flex flex-1 flex-col gap-2">
              {label && <label>{label}</label>}
              <div className="relative w-full flex-1">
                {iconSrc && (
                  <Image
                    src={iconSrc}
                    alt={iconAlt || "icon"}
                    width={20}
                    height={20}
                    className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2"
                  />
                )}

                <ReactDatePicker
                  selected={field.value}
                  onChange={(date: Date | null) => field.onChange(date)}
                  placeholderText={placeholder}
                  dateFormat={dateFormat || "MM/dd/yyyy"}
                  showTimeSelect={showTimeSelect ?? false}
                  timeInputLabel="Time:"
                  disabled={disabled}
                  className={iconSrc ? "pl-10" : ""}
                  wrapperClassName="date-picker w-full"
                />

                {fieldState.error && (
                  <p className="text-sm text-red-500">
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            </div>
          )}
        />
      );

    case "select":
      return (
        <Controller
          control={control}
          name={name as Path<T>}
          render={({ field, fieldState }) => (
            <div className="flex flex-col flex-1 gap-2">
              {label && <label>{label}</label>}

              <Select
                value={field.value}
                onValueChange={field.onChange}
                disabled={disabled}
              >
                <SelectTrigger className="data-[size=default]:h-10 w-full bg-dark-400  placeholder:text-dark-600 border-dark-500 focus:ring-0 focus:ring-offset-0 !important">
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>

                <SelectContent className="bg-dark-400 border-dark-500 !important">
                  {children}
                </SelectContent>
              </Select>

              {fieldState.error && (
                <p className="text-sm text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      );

    case "radio":
      return (
        <Controller
          control={control}
          name={name as Path<T>}
          render={({ field, fieldState }) => (
            <div className="flex flex-1 flex-col gap-2">
              {label && <label>{label}</label>}

              <RadioGroup
                value={field.value}
                onValueChange={field.onChange}
                className="flex gap-6 w-full"
                defaultValue={field.value}
              >
                {children}
              </RadioGroup>

              {fieldState.error && (
                <p className="text-sm text-red-500">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      );

    case "skeleton":
      return <div className="h-10 w-full animate-pulse rounded-md bg-muted" />;

    default:
      return null;
  }
}
