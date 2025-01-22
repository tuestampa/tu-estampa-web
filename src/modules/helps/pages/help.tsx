import React, { useState } from "react";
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
import {
  FaShoppingCart,
  FaChartLine,
  FaExchangeAlt,
  FaTruck,
  FaUser,
} from "react-icons/fa";

const contactFormSchema = z.object({
  nombre: z.string().min(1, "El nombre es requerido"),
  email: z.string().email("Email inválido"),
  mensaje: z.string().min(1, "El mensaje es requerido"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      nombre: "",
      email: "",
      mensaje: "",
    },
  });

  const helpCategories = [
    {
      id: 1,
      title: "Compras",
      icon: <FaShoppingCart className="w-6 h-6" />,
      link: "/ayuda/compras",
    },
    {
      id: 2,
      title: "Ventas",
      icon: <FaChartLine className="w-6 h-6" />,
      link: "/ayuda/ventas",
    },
    {
      id: 3,
      title: "Devoluciones",
      icon: <FaExchangeAlt className="w-6 h-6" />,
      link: "/ayuda/devoluciones",
    },
    {
      id: 4,
      title: "Envíos",
      icon: <FaTruck className="w-6 h-6" />,
      link: "/ayuda/envios",
    },
    {
      id: 5,
      title: "Mi cuenta",
      icon: <FaUser className="w-6 h-6" />,
      link: "/ayuda/mi-cuenta",
    },
  ];

  const faqItems = [
    {
      id: 1,
      question: "¿Cómo realizo una compra?",
      answer:
        "Para realizar una compra, selecciona los productos que deseas...",
    },
    {
      id: 2,
      question: "¿Cómo puedo hacer seguimiento a mi pedido?",
      answer: "Puedes hacer seguimiento a tu pedido desde tu cuenta...",
    },
    // Add more FAQ items as needed
  ];

  const onSubmit = (data: ContactFormValues) => {
    // Handle form submission
    console.log(data);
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
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
        {helpCategories.map((category) => (
          <a
            key={category.id}
            href={category.link}
            className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
              {category.icon}
            </div>
            <span className="text-sm font-medium text-gray-700">
              {category.title}
            </span>
          </a>
        ))}
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mb-12">
        <h2 className="text-xl font-semibold mb-6">Preguntas frecuentes</h2>
        <div className="space-y-4">
          {faqItems.map((item) => (
            <details
              key={item.id}
              className="bg-white p-4 rounded-lg shadow-sm cursor-pointer"
            >
              <summary className="font-medium text-gray-800">
                {item.question}
              </summary>
              <p className="mt-2 text-gray-600">{item.answer}</p>
            </details>
          ))}
        </div>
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
