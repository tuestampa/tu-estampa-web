import { Button } from "@/modules/shared/components/ui/button";
import { Textarea } from "@/modules/shared/components/ui/text-area";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  QuestionFormSchema,
  questionFormSchema,
} from "../../zod-schemas/question-schemas";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/modules/shared/components/ui/form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createQuestion } from "../../api/questions-api";
import { v4 } from "uuid";
import { useToast } from "@/modules/shared/components/ui/use-toast";
import {
  UseProductQuestionsQueryData,
  UseProductQuestionsQueryKey,
} from "../../queries/question-queries";

export interface ProductQuestionFormProps {
  productId: string;
  queryKey?: UseProductQuestionsQueryKey;
}

const ProductQuestionForm = ({
  productId,
  queryKey,
}: ProductQuestionFormProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<QuestionFormSchema>({
    resolver: zodResolver(questionFormSchema),
    defaultValues: {
      id: v4(),
      content: "",
      productId,
    },
  });

  const createQuestionMutation = useMutation({
    mutationFn: createQuestion,
    onError: () => {
      // TODO: HANDLE ERROR
    },
    onSuccess: (_, variables) => {
      form.reset({ id: v4(), content: "", productId });

      toast({
        title: "Pregunta enviada.",
        description: "Se envió la pregunta correctamente!",
      });

      if (queryKey) {
        queryClient.setQueryData(
          queryKey,
          (data: UseProductQuestionsQueryData) => {
            return data
              ? {
                  ...data,
                  results: [{ ...variables, answer: null }, ...data.results],
                }
              : data;
          }
        );
      }
    },
  });

  const handleSubmit = form.handleSubmit((values: QuestionFormSchema) => {
    createQuestionMutation.mutate(values);
  });

  return (
    <Form {...form}>
      <form className="space-y-2" onSubmit={handleSubmit}>
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hacá una pregunta</FormLabel>
              <FormControl>
                <Textarea placeholder="Escribí tu pregunta..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Button type="submit" isLoading={createQuestionMutation.isPending}>
            Enviar
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default ProductQuestionForm;
