import { WarningCircle, CheckCircle } from "@phosphor-icons/react";
import { cn } from "@/lib/utils/cn";

const FormAlert = ({ message, tone = "error" }: { message?: string | null; tone?: "error" | "success" }) =>
  message ? (
    <div
      role="alert"
      className={cn(
        "flex animate-fade-up items-start gap-2.5 rounded-2xl border px-4 py-3 text-[13.5px] font-medium leading-snug",
        tone === "error"
          ? "border-red-200/80 bg-red-50/80 text-red-700"
          : "border-emerald-200/80 bg-emerald-50/80 text-emerald-800",
      )}
    >
      {tone === "error" ? (
        <WarningCircle size={18} weight="duotone" className="mt-px shrink-0" />
      ) : (
        <CheckCircle size={18} weight="duotone" className="mt-px shrink-0" />
      )}
      {message}
    </div>
  ) : null;

export default FormAlert;
