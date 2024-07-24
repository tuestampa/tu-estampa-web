export interface Question {
  id: string;
  content: string;
  createdAt: Date;
  answer: {
    id: string;
    content: string;
    createdAt: string;
  } | null;
}
