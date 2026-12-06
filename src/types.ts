export interface Room {
  id: string;
  name: string;
  capacity: number;
  beds: string;
  bathroom: string;
  amenities: string[];
  price: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  isPartner: boolean;
}
