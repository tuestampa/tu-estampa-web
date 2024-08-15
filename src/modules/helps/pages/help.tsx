import React from "react";
import { Button } from "@/modules/shared/components/ui/button";
import CardHelp from "../components/card-help";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
} from "@/modules/shared/components/ui/form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  helpAddFormSchema,
  HelpAddFormSchema,
} from "../zod-schemas/help-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 } from "uuid";
import { createAddHelp } from "../api/help";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/modules/shared/components/ui/select";
import { Input } from "@/modules/shared/components/ui/input";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import { useHelpCategoriesQuery } from "../queries/help-queries";
import QueryMatcher from "@/modules/shared/components/data-display/query-matcher";

export interface HelpCenterFormProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {}

const HelpCenterForm = ({ className, ...props }: HelpCenterFormProps) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [helpCategoryQueryResult] = useHelpCategoriesQuery();

  const form = useForm<HelpAddFormSchema>({
    resolver: zodResolver(helpAddFormSchema),
    defaultValues: {
      id: v4(),
      categoryId: "",
      name: "",
    },
  });

  const createAddHelpMutation = useMutation({
    mutationFn: createAddHelp,
    onSuccess: () => {
      toast({
        title: "Ayuda creada.",
        description: "Se agrego la ayuda correctamente!",
      });
      queryClient.invalidateQueries({ queryKey: ["help"] });

      navigate("/helps-management/helps");
    },
  });

  function onSubmit(data: HelpAddFormSchema) {
    createAddHelpMutation.mutate(data);
  }

  return (
    <div className={`container mx-auto p-6 ${className}`} {...props}>
      <h1 className="text-center text-4xl font-bold mb-6">
        Centro de Ayuda Tuestampa
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex justify-center">
          <img
            src="/src/assets/peoplelaptop.png"
            alt="Centro de Ayuda"
            width={500}
            height={400}
            className="rounded-md"
          />
        </div>
        <div>
          {/*INICIO DEL FORMULARIO DE AYUDA DE CLIENTES*/}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Tipo de Solicitud" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="comprando">Comprando</SelectItem>
                        <SelectItem value="vendiendo">Vendiendo</SelectItem>
                        <SelectItem value="delivery">Delivery</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="nombre completo" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="email" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder="telefono" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="Dejanos tu comentario"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/*FIN DEL FORMULARIO DE LOS CLIENTES*/}
              <div className=" flex justify-end">
                <Button type="submit" className="bg-primary">
                  Enviar
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
      <div className="container mt-6">
        <QueryMatcher queryResult={helpCategoryQueryResult}>
          {(data) => (
            <div className="grid grid-cols-2 gap-6">
              {data.results.length > 0 ? (
                data.results.map((helpCategory) => (
                  <CardHelp
                    key={helpCategory.id}
                    name={helpCategory.name}
                    description={helpCategory.description}
                    icon={helpCategory.icon}
                  />
                ))
              ) : (
                <p>No hay categorías de ayuda disponibles.</p>
              )}
            </div>
          )}
        </QueryMatcher>
      </div>
    </div>
  );
};

export default HelpCenterForm;
