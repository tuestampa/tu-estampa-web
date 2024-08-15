export interface Help {
  id: string;
  name: string;
  category: { id: string; name: string };
  content: string;
  isActive: boolean;
  createdAt: Date;
}
