import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { InputWithIcon } from "@/components/ui/InputWithIcon";
import { CheckBox, CheckBoxLabel } from "@/components/ui/checkbox";
import { Separator } from "@radix-ui/react-select";
import React, { useState } from "react";

interface DownloadFormDialogProps {
  triggerText: string;
  dialogTitle: string;
  onSubmit: (formData: { name: string; mobile: string; email: string }, fileType?: string) => void;
  checkboxLabel: React.ReactNode;
  buttonClassName?: string;
  dialogContentClassName?: string;
  onSuccess?: () => void;
  fileType?: string;
}

export const  DownloadFormDialog: React.FC<DownloadFormDialogProps> = ({
  triggerText,
  dialogTitle,
  onSubmit,
  checkboxLabel,
  buttonClassName,
  dialogContentClassName,
  onSuccess,
  fileType
}) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSubmit = () => {
    onSubmit({ name, mobile, email }, fileType);
    if (onSuccess) {
      onSuccess();
    }
    setDialogOpen(false); // Close dialog on submit
  };

  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogTrigger className={buttonClassName}>{triggerText}</DialogTrigger>
      <DialogContent className={dialogContentClassName}>
        <DialogHeader>
          <DialogTitle className="bg-[#24343B] text-center text-white font-semibold text-xl rounded-t-lg p-4">
            {dialogTitle}
          </DialogTitle>
          <DialogDescription className="flex flex-col items-center justify-center gap-6 p-6">
            <div>
              <p className="text-base font-medium">
                Please fill the required fields
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:w-[58vw] xl:w-[28vw]">
              <InputWithIcon
                icon={
                  <img
                    src="/icons/user.png"
                    alt="User Icon"
                    className="w-5 h-5"
                    loading="lazy"
                  />
                }
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <InputWithIcon
                icon={
                  <img
                    src="/icons/phone.png"
                    alt="User Icon"
                    className="w-5 h-5"
                    loading="lazy"
                  />
                }
                placeholder="Whatsapp No."
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
              <InputWithIcon
                icon={
                  <img
                    src="/icons/mail.png"
                    alt="User Icon"
                    className="w-5 h-5"
                    loading="lazy"
                  />
                }
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </DialogDescription>
        </DialogHeader>
        <Separator className="border-t border-gray-300 dark:border-gray-700" />
        <DialogFooter className="">
          <CheckBox className="">
            <CheckBoxLabel>{checkboxLabel}</CheckBoxLabel>
          </CheckBox>
          <button
            className="bg-[#E74238] w-fit mx-auto text-white px-4 py-2 text-nowrap rounded-md mt-8 cursor-pointer"
            onClick={handleSubmit}
          >
            Submit
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};