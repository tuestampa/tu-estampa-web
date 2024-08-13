export interface Category {
  id: string;
  name: string;
  image: string;
  isActive: boolean;
  parentCategoryId: { id: string; name: string };
  createdAt: Date;
}
