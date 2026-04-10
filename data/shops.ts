export interface Shop {
  id: string;
  name: string;
  city: string;
  rating: number;
  reviews: number;
  speciality: string;
  priceTag: "budget" | "mid" | "premium";
  certified: boolean;
}

export const shops: Shop[] = [
  {
    id: "1",
    name: "Tanishq",
    city: "Mumbai",
    rating: 4.8,
    reviews: 12400,
    speciality: "Bridal Collections & Diamond Jewellery",
    priceTag: "premium",
    certified: true,
  },
  {
    id: "2",
    name: "Malabar Gold & Diamonds",
    city: "Kochi",
    rating: 4.7,
    reviews: 9800,
    speciality: "Traditional South Indian Designs",
    priceTag: "mid",
    certified: true,
  },
  {
    id: "3",
    name: "Kalyan Jewellers",
    city: "Chennai",
    rating: 4.6,
    reviews: 8500,
    speciality: "Temple Jewellery & Antique Designs",
    priceTag: "mid",
    certified: true,
  },
  {
    id: "4",
    name: "PC Jeweller",
    city: "Delhi",
    rating: 4.3,
    reviews: 5200,
    speciality: "Budget-Friendly Gold Coins & Bars",
    priceTag: "budget",
    certified: true,
  },
  {
    id: "5",
    name: "Joyalukkas",
    city: "Bangalore",
    rating: 4.5,
    reviews: 7100,
    speciality: "Contemporary & Fusion Jewellery",
    priceTag: "mid",
    certified: true,
  },
  {
    id: "6",
    name: "Senco Gold",
    city: "Kolkata",
    rating: 4.4,
    reviews: 4800,
    speciality: "Bengali Traditional Jewellery",
    priceTag: "mid",
    certified: true,
  },
];
