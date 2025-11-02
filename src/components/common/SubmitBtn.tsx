import { Button } from "../ui/button";

export function SubmitBtn({
  children,
  disabled,
}: {
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <Button
      type="submit"
      className="w-full btn-primary text-base font-semibold py-6 rounded-lg transition-all duration-200"
      disabled={disabled}
    >
      {children}
    </Button>
  );
}
