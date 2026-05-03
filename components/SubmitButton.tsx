import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";

interface ButtonProps {
  isLoading: boolean;
  classname?: string;
  children?: React.ReactNode;
}

export default function SubmitButton({
  isLoading,
  classname,
  children,
}: ButtonProps) {
  return (
    <Button
      type="submit"
      disabled={isLoading}
      className={classname ?? "shad-primary-btn w-full"}
    >
      {isLoading ? (
        <div className="flex items-center gap-4">
          <Image
            src="/assets/icons/spinner.svg"
            alt="loader"
            width={24}
            height={24}
            className="animate-spin"
          />
          Loading...
        </div>
      ) : (
        children
      )}
    </Button>
  );
}
