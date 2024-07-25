export interface Address {
  id: number;
  name: string;
  lineOne: string;
  lineTwo: string | null;
  country: { id: string; name: string };
  city: string;
  postalCode: string;
  createdAt: string;
}
