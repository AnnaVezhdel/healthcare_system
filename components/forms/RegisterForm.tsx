"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import CustomFormField from "../CustomFormField";
import SubmitButton from "../SubmitButton";
import { useState } from "react";
import { userFormValidation } from "@/lib/validation";
import { useRouter } from "next/navigation";
import { createUser } from "@/lib/actions/patient.actions";
import { RadioGroupItem } from "../ui/radio-group";
import { Doctors, IdentificationTypes } from "@/constants";
import { SelectItem } from "../ui/select";
import Image from "next/image";

type FormValues = z.infer<typeof userFormValidation>;

const RegisterForm = ({ user }: { user: User }) => {
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(userFormValidation),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
    },
  });

  async function onSubmit({ name, email, phone }: FormValues) {
    setIsLoading(true);
    try {
      const userData = {
        name,
        email,
        phone,
      };
      const user = await createUser(userData);
      if (user) router.push(`/patients/${user.$id}/register`);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex-1 space-y-8">
      <section className="space-y-4">
        <h1 className="header">Welcome 👋</h1>
        <p className="text-dark-700">Let us know more about yourself.</p>
      </section>
      <section className="space-y-6">
        <h2 className="sub-header">Personal Information</h2>
      </section>

      <CustomFormField
        control={form.control}
        name="name"
        label="Full name"
        placeholder="John Doe"
        iconSrc="/assets/icons/user.svg"
        iconAlt="user"
      />
      <div className="flex flex-col gap-6 xl:flex-row">
        <CustomFormField
          control={form.control}
          name="email"
          label="Email"
          placeholder="johndoe@gmail.com"
          iconSrc="/assets/icons/email.svg"
          iconAlt="email"
        />

        <CustomFormField
          control={form.control}
          name="phone"
          label="Phone number"
          fieldType="phone"
          placeholder="(555) 123-4567"
        />
      </div>
      <div className="flex flex-col gap-6 xl:flex-row">
        <CustomFormField
          fieldType="datepicker"
          control={form.control}
          name="birthDate"
          label="Date of Birth"
          placeholder="Select your birth date"
          iconSrc="/assets/icons/calendar.svg"
          iconAlt="calendar"
        />

        <CustomFormField
          control={form.control}
          name="gender"
          label="Gender"
          fieldType="radio"
        >
          <div className="flex items-center bg-input/30 gap-2 border text-sm px-3 py-2 rounded-md">
            <RadioGroupItem value="male" id="male" />
            <label className="cursor-pointer" htmlFor="male">
              Male
            </label>
          </div>

          <div className="flex items-center bg-input/30 gap-2 border text-sm px-3 py-2 rounded-md">
            <RadioGroupItem value="female" id="female" />
            <label className="cursor-pointer" htmlFor="female">
              Female
            </label>
          </div>
        </CustomFormField>
      </div>

      <div className="flex flex-col gap-6 xl:flex-row">
        <CustomFormField
          control={form.control}
          name="address"
          label="Address"
          placeholder="14 Street, New York, NY-5101"
        />

        <CustomFormField
          control={form.control}
          name="occupation"
          label="Occupation"
          placeholder="Software Engineer"
        />
      </div>
      <div className="flex flex-col gap-6 xl:flex-row">
        <CustomFormField
          control={form.control}
          name="emergencyContactName"
          label="Emerdency contact name"
          placeholder="Guardian's name"
        />

        <CustomFormField
          control={form.control}
          name="emergencyContactNumber"
          label="Emergency contact number"
          fieldType="phone"
          placeholder="(555) 123-4567"
        />
      </div>
      <section className="space-y-6">
        <h2 className="sub-header">Medical Information</h2>
      </section>
      <CustomFormField
        control={form.control}
        name="primaryPhysician"
        label="Primary Physician"
        fieldType="select"
        placeholder="Select a physician"
      >
        {Doctors.map((doctor) => (
          <SelectItem key={doctor.name} value={doctor.name}>
            <div className="flex cursor-pointer items-center gap-2">
              <Image
                src={doctor.image}
                width={32}
                height={32}
                alt={doctor.name}
                className="rounded-full border border-dark-500"
              />
              <p>{doctor.name}</p>
            </div>
          </SelectItem>
        ))}
      </CustomFormField>
      <div className="flex flex-col gap-6 xl:flex-row">
        <CustomFormField
          control={form.control}
          name="insuranceProvider"
          label="Insurance Provider"
          placeholder="BlueCross"
        />

        <CustomFormField
          control={form.control}
          name="insurancePolicyNumber"
          label="Insurance Policy Number"
          placeholder="AB123456789"
        />
      </div>
      <div className="flex flex-col gap-6 xl:flex-row">
        <CustomFormField
          control={form.control}
          fieldType="textarea"
          name="allergies"
          label="Allergies (if any)"
          placeholder="Peanuts, Penicillin, Pollen"
        />

        <CustomFormField
          control={form.control}
          fieldType="textarea"
          name="currentMedication"
          label="Current medication (if any)"
          placeholder="Ibuprofen 200mg, Paracetamol 500mg"
        />
      </div>
      <div className="flex flex-col gap-6 xl:flex-row">
        <CustomFormField
          control={form.control}
          fieldType="textarea"
          name="familyMedicalHistory"
          label="Family medical history"
          placeholder="Mother had diabetes.."
        />

        <CustomFormField
          control={form.control}
          fieldType="textarea"
          name="pastMedicalHistory"
          label="Past Medical History"
          placeholder="Appendectomy.."
        />
      </div>
      <section className="space-y-6">
        <h2 className="sub-header">Identification and Verification</h2>
      </section>
      <CustomFormField
        control={form.control}
        name="identificationType"
        label="Identification type"
        fieldType="select"
        placeholder="Select an identification type"
      >
        {IdentificationTypes.map((type) => (
          <SelectItem key={type} value={type}>
            {type}
          </SelectItem>
        ))}
      </CustomFormField>
      <SubmitButton isLoading={isLoading}>Get Started</SubmitButton>
    </form>
  );
};

export default RegisterForm;
