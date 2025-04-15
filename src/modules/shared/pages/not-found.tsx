import notFound from "@/assets/error-404.png";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-12">
      <img src={notFound} alt="Not found" width={250} height={250} />
      <h2 className="text-2xl">No se encontro lo que buscabas.</h2>
    </div>
  );
}
