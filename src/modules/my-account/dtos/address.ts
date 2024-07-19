export interface Address {
  id: number;
  name: string;
  lineOne: string;
  lineTwo: string;
  country: { id: string; name: string };
  city: string;
  postalCode: string;
  createdAt: Date;
}
