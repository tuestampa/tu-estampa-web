import { useState } from "react";
import { Input } from "@/modules/shared/components/ui/input";
import { Button } from "@/modules/shared/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/modules/shared/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { useHelpCategoriesQuery } from "@/modules/helps/queries/help-categories-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";
import { HelpCategory } from "@/modules/helps/hooks/helpService";
import { useHelpsQuery } from "@/modules/helps/queries/help-queries";
import { LuPointer } from "react-icons/lu";
import { cn } from "@/modules/shared/lib";

const contactFormSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  email: z.string().email("Email inválido"),
  mensaje: z.string().min(1, "El mensaje es requerido"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const HelpCenter = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHelpCategory, setSelectedHelpCategory] =
    useState<HelpCategory | null>(null);
  const [helpCategoriesQueryResult] = useHelpCategoriesQuery();
  const [helpsQueryResult] = useHelpsQuery({
    criteria: {
      filters: [
        { field: "categoryId", operator: "=", value: selectedHelpCategory?.id },
      ],
    },
    enabled: !!selectedHelpCategory,
  });

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      nombre: "",
      email: "",
      mensaje: "",
    },
  });

  const onSubmit = (_data: ContactFormValues) => {
    // TODO: Handle form submission
    toast({
      title: "Mensaje enviado",
      description: "Nos pondremos en contacto contigo pronto.",
    });
    form.reset();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-center mb-8">
        ¿Cómo podemos ayudarte?
      </h1>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <Input
          type="text"
          placeholder="Por favor escribe tu consulta"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full"
        />
      </div>

      {/* Help Categories */}
      <QueryMatcher queryResult={helpCategoriesQueryResult}>
        {({ results }) => (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
            {results.map((category) => (
              <button
                type="button"
                key={category.id}
                className={cn(
                  "flex flex-col items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow",
                  {
                    "ring-1 ring-primary": selectedHelpCategory === category,
                  }
                )}
                onClick={() => setSelectedHelpCategory(category)}
              >
                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-full mb-2">
                  <img
                    src={category.icon}
                    width={16 * 3}
                    height={16 * 3}
                    alt=""
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        )}
      </QueryMatcher>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mb-12">
        <h2 className="text-xl font-semibold mb-6">Preguntas frecuentes</h2>

        {selectedHelpCategory !== null ? (
          <QueryMatcher queryResult={helpsQueryResult}>
            {({ results }) => (
              <div className="space-y-4">
                {results
                  .filter((help) => {
                    if (searchQuery.length === 0) {
                      return true;
                    }

                    const loweredCaseSearch = searchQuery.toLowerCase();

                    return (
                      help.name.toLowerCase().includes(loweredCaseSearch) ||
                      help.content
                        .toLocaleLowerCase()
                        .includes(loweredCaseSearch)
                    );
                  })
                  .map((help) => (
                    <details
                      key={help.id}
                      className="bg-white p-4 rounded-lg shadow-sm cursor-pointer"
                    >
                      <summary className="font-medium text-gray-800">
                        {help.name}
                      </summary>
                      <p className="mt-2 text-gray-600">{help.content}</p>
                    </details>
                  ))}
              </div>
            )}
          </QueryMatcher>
        ) : (
          <p className="text-2xl text-gray-500 text-center py-8">
            Selecciona una categoría
            <LuPointer className="inline-block ml-2" />
          </p>
        )}
      </div>

      {/* Contact Form */}
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-sm">
        <h2 className="text-xl font-semibold mb-6">
          ¿No encontraste lo que buscabas?
        </h2>
        <p className="text-gray-600 mb-6">
          Escríbenos un mensaje con tu consulta y te ayudaremos
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="nombre"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="mensaje"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mensaje</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              Enviar
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default HelpCenter;
