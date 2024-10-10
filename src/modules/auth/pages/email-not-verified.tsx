import { Button } from "@/modules/shared/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { IoMail } from "react-icons/io5";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { formatDate, parseDateFromDatetimeFormat } from "@/modules/shared/lib";
import { useEffect, useRef, useState } from "react";
import { differenceInSeconds } from "date-fns";
import { resendVerificationEmail } from "../api/auth";

function isEmailAlreadyVerified(error: any) {
  return (
    error?.response?.status === 409 &&
    error?.response?.data?.errorCode === "EMAIL_VERIFIED"
  );
}

function getLastSent() {
  const lastSent = localStorage.getItem("last-verify-email-sent@1.0.0");

  if (!lastSent) {
    return null;
  }

  const parsedDate = parseDateFromDatetimeFormat(lastSent);

  return parsedDate;
}

function storeLastSent(date: Date) {
  localStorage.setItem("last-verify-email-sent@1.0.0", formatDate(date));
}

const threeMinutesInSeconds = 180;

export const EmailNotVerified = () => {
  const { toast } = useToast();
  const timer = useRef<any>(null);
  const lastSent = getLastSent();
  const [counterInSeconds, setCounterInSeconds] = useState(
    lastSent
      ? differenceInSeconds(new Date(), lastSent)
      : threeMinutesInSeconds + 1
  );
  const canSendMail =
    lastSent === null || counterInSeconds > threeMinutesInSeconds;

  const initCounter = () => {
    if (timer.current) {
      clearInterval(timer.current);
    }

    timer.current = setInterval(
      () =>
        setCounterInSeconds((counter) => {
          const newCounter = counter + 1;

          if (newCounter > threeMinutesInSeconds && timer.current) {
            clearInterval(timer.current);
          }

          return newCounter;
        }),
      1000
    );
  };

  const resendVerificationEmailMutation = useMutation({
    mutationFn: async () => {
      if (!canSendMail) {
        return;
      }

      await resendVerificationEmail();

      storeLastSent(new Date());
      setCounterInSeconds(0);
      initCounter();
    },
    onSuccess() {
      toast({
        title: "Email de verificación",
        description: "El correo ha sido reenviado!",
        className: "bg-green-500 text-white",
      });
    },
  });

  useEffect(() => {
    initCounter();
  }, []);

  return (
    <div className="container py-14 max-w-[450px]">
      <div className="text-center">
        <span className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full">
          <IoMail className="text-4xl text-white opacity-70" />
        </span>
      </div>
      <div className="text-center text-3xl mt-4">
        Verifica tu dirección de correo electrónico
      </div>
      <div className="text-center text-gray-800 mt-4">
        Se ha envíado un link de verificación.
      </div>
      <div className="text-center text-gray-800">
        Haz click en el link enviado para completar el proceso.
      </div>
      <div className="text-center mt-4">
        {resendVerificationEmailMutation.error ? (
          isEmailAlreadyVerified(resendVerificationEmailMutation.error) ? (
            <div className="text-red-500 italic">
              Su correo ya está verificado
            </div>
          ) : (
            <div className="text-red-500 italic">
              Ha ocurrido un error intente más tarde
            </div>
          )
        ) : (
          <Button
            type="button"
            size="lg"
            isLoading={resendVerificationEmailMutation.isPending}
            onClick={() => resendVerificationEmailMutation.mutate()}
            disabled={counterInSeconds < threeMinutesInSeconds}
          >
            {counterInSeconds > threeMinutesInSeconds
              ? "Reenviar correo electrónico"
              : `Reenviar en ${
                  threeMinutesInSeconds - counterInSeconds
                } segundos`}
          </Button>
        )}
      </div>
    </div>
  );
};

export default EmailNotVerified;
