export interface Question {
  id: string;
  content: string;
  createdAt: Date;
  product: {
    id: string;
    name: string;
    image: string;
  };
  answer: {
    id: string;
    content: string;
    createdAt: string;
  } | null;
}
