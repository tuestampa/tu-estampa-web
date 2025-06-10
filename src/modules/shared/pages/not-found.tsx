import notFound from "@/assets/error-404.png";
import { cn } from "@/modules/shared/lib";

export default function NotFound({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-5 py-12",
        className
      )}
    >
      <img src={notFound} alt="Not found" width={250} height={250} />
      <h2 className="text-2xl">No se encontro lo que buscabas.</h2>
    </div>
  );
}
