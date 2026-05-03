"use client";

import { Controller, Control, FieldValues, Path } from "react-hook-form";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import dynamic from "next/dynamic";
import "react-phone-number-input/style.css";

const PhoneInput = dynamic(() => import("react-phone-number-input"), {
  ssr: false,
});

type Props<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  fieldType?: "input" | "phone" | "textarea" | "checkbox" | "datepicker";
  iconSrc?: string;
  iconAlt?: string;
  disabled?: boolean;
  dateFormat?: string;
};

export default function CustomFormField<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  fieldType = "input",
  iconSrc,
  iconAlt,
}: Props<T>) {
  switch (fieldType) {
    case "input":
      return (
        <Controller
          control={control}
          name={name}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-2">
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
                  {...field}
                />
              </div>
              {fieldState.error && (
                <p className="text-red-500 text-sm">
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
          name={name}
          render={({ field, fieldState }) => (
            <div className="flex flex-col gap-2">
              {label && <label>{label}</label>}

              <PhoneInput
                defaultCountry="US"
                placeholder={placeholder}
                value={field.value}
                onChange={(value) => field.onChange(value ?? "")}
              />

              {fieldState.error && (
                <p className="text-red-500 text-sm">
                  {fieldState.error.message}
                </p>
              )}
            </div>
          )}
        />
      );
    default:
      return null;
  }
}
