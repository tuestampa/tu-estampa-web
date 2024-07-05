import { productsquestions } from "@/modules/home/data/products";
import ProductQuestions from "../../components/ui/productquestions";
import SectionTitle from "../../components/ui/section-title";

const Conversations = () => {
  return (
    <div>
      <SectionTitle>Preguntas y Respuestas</SectionTitle>
      <div className="space-y-4">
        {productsquestions.map((card, index) => (
          <ProductQuestions
            key={index}
            product={card.product}
            image={card.image}
            questions={card.questions}
            avatar={card.avatar}
            store={card.store}
            date={card.date}
          />
        ))}
      </div>
    </div>
  );
};

export default Conversations;
