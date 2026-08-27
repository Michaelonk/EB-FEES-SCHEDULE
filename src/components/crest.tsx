import { cn } from "@/lib/utils";

export function Crest({ className }: { className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="Eaglebreed School"
      className={cn("h-[4.5rem] w-auto sm:h-[5.5rem]", className)}
    />
  );
}
