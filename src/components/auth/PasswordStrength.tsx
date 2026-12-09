import { Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils/cn";

/** Client-side mirror of the password rules the app already enforced. Unchanged. */
export const PASSWORD_RULES = [
  { label: "8+ characters", test: (p: string) => p.length >= 8 },
  { label: "Uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Lowercase letter", test: (p: string) => /[a-z]/.test(p) },
  { label: "Number", test: (p: string) => /\d/.test(p) },
  { label: "Symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export const isStrongPassword = (password: string) =>
  PASSWORD_RULES.every((rule) => rule.test(password));

const LEVELS = [
  { label: "", bar: "bg-sand-200", text: "text-charcoal-300" },
  { label: "Weak", bar: "bg-red-400", text: "text-red-600" },
  { label: "Weak", bar: "bg-red-400", text: "text-red-600" },
  { label: "Fair", bar: "bg-tangerine", text: "text-tangerine-600" },
  { label: "Almost there", bar: "bg-tangerine", text: "text-tangerine-600" },
  { label: "Strong", bar: "bg-emerald-500", text: "text-emerald-600" },
];

const PasswordStrength = ({ password, id }: { password: string; id?: string }) => {
  const passed = PASSWORD_RULES.filter((r) => r.test(password)).length;
  const level = LEVELS[passed];

  return (
    <div id={id} className="pt-3">
      <div className="flex items-center gap-3">
        <div className="flex flex-1 gap-1" aria-hidden>
          {PASSWORD_RULES.map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-sand-200">
              <span
                className={cn(
                  "block h-full origin-left rounded-full transition-transform duration-300 ease-out",
                  level.bar,
                  i < passed ? "scale-x-100" : "scale-x-0",
                )}
              />
            </span>
          ))}
        </div>
        <span className={cn("min-w-[84px] text-right text-[12px] font-semibold", level.text)} aria-live="polite">
          {password ? level.label : ""}
        </span>
      </div>
      <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 sm:grid-cols-3" aria-label="Password requirements">
        {PASSWORD_RULES.map((rule) => {
          const ok = rule.test(password);
          return (
            <li
              key={rule.label}
              className={cn(
                "inline-flex items-center gap-1.5 text-[12px] font-medium transition-colors duration-200",
                ok ? "text-emerald-700" : "text-charcoal-400",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-all duration-200",
                  ok ? "border-emerald-500 bg-emerald-500 text-white" : "border-sand-300 bg-white",
                )}
              >
                <Check size={8} weight="bold" className={cn("transition-transform duration-200", ok ? "scale-100" : "scale-0")} />
              </span>
              {rule.label}
              <span className="sr-only">{ok ? " — met" : " — not met"}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PasswordStrength;
