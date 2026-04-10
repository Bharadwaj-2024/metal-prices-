export interface City {
  name: string;
  state: string;
  offset: number; // ₹ offset from base price per 10g
}

export const cities: City[] = [
  { name: "Mumbai", state: "Maharashtra", offset: 0 },
  { name: "Delhi", state: "Delhi", offset: 50 },
  { name: "Chennai", state: "Tamil Nadu", offset: -30 },
  { name: "Kolkata", state: "West Bengal", offset: 20 },
  { name: "Bangalore", state: "Karnataka", offset: 10 },
  { name: "Hyderabad", state: "Telangana", offset: -10 },
  { name: "Ahmedabad", state: "Gujarat", offset: -20 },
  { name: "Pune", state: "Maharashtra", offset: 5 },
  { name: "Jaipur", state: "Rajasthan", offset: 30 },
  { name: "Lucknow", state: "Uttar Pradesh", offset: 40 },
  { name: "Kochi", state: "Kerala", offset: -15 },
  { name: "Coimbatore", state: "Tamil Nadu", offset: -25 },
  { name: "Chandigarh", state: "Punjab", offset: 35 },
  { name: "Bhopal", state: "Madhya Pradesh", offset: 25 },
  { name: "Patna", state: "Bihar", offset: 45 },
  { name: "Visakhapatnam", state: "Andhra Pradesh", offset: -5 },
];
