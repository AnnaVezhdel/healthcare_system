import RegisterForm from "@/components/forms/RegisterForm";
import Image from "next/image";
import { getUser } from "@/lib/actions/patient.actions";
import React from "react";

export const dynamic = "force-dynamic";

const Register = async ({ params }: { params: { userId: string } }) => {
  const user = await getUser(params.userId);

  return (
    <div className="flex h-screen max-h-screen">
      <section className="flex-1 my-auto remove-scrollbar container">
        <div className="sub-container max-w-124 flex-col py-10 m-auto">
          <Image
            src="/assets/icons/logo-full.svg"
            height={1000}
            width={1000}
            alt="patient"
            className="mb-12 h-10 w-fit"
          />

          <RegisterForm user={user} />

          <div className="text-14-regular mt-20 flex justify-between">
            <p className="justify-items-end text-dark-600 xl:text-left">
              © 2026 CarePulse
            </p>
          </div>
        </div>
      </section>

      <div className="flex-1">
        <Image
          src="/assets/images/register-img.png"
          height={1000}
          width={1000}
          alt="patient"
          className="object-cover h-full w-full"
        />
      </div>
    </div>
  );
};

export default Register;
