export type FlavorId = "pomegranate" | "citrus" | "green";

export type Product = {
  id: FlavorId;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  color: string;
  background: string;
  price: number;
  ingredients: string[];
  highlights: string[];
  nutrition: { calories: number; fat: string; saturatedFat: string; cholesterol: string; sodium: string; carbs: string; fiber: string; sugar: string; addedSugar: string; protein: string; vitaminC: string; serving: string };
  benefits: string[];
};

// Demo product data for this portfolio concept. Verify all ingredients and
// nutrition values with approved product specifications before a real launch.
export const products: Product[] = [
  {
    id: "pomegranate", number: "01", name: "Pomegranate", subtitle: "THE BOLD ONE",
    description: "A deep ruby blend with a lively tart finish and the unmistakable character of ripe pomegranate.",
    image: "/images/hero-pomegranate.webp", color: "#b91f42", background: "#f5e1df", price: 4.99,
    ingredients: ["Cold-pressed pomegranate", "Filtered water", "Fresh lemon"],
    highlights: ["Cold-pressed", "No artificial colors", "Plant-based"],
    nutrition: { calories: 110, fat: "0g", saturatedFat: "0g", cholesterol: "0mg", sodium: "10mg", carbs: "26g", fiber: "1g", sugar: "22g", addedSugar: "0g", protein: "1g", vitaminC: "18% DV", serving: "12 fl oz (355ml)" },
    benefits: ["Naturally occurring plant compounds", "A bright source of fruit flavor", "Made with a short ingredient list"],
  },
  {
    id: "citrus", number: "02", name: "Citrus", subtitle: "THE BRIGHT ONE",
    description: "A sunny mix of orange, lemon and grapefruit with a crisp, clean finish that wakes up the palate.",
    image: "/images/hero-citrus.webp", color: "#e97820", background: "#f8e9d7", price: 4.99,
    ingredients: ["Fresh orange", "Fresh grapefruit", "Fresh lemon", "Filtered water"],
    highlights: ["Cold-pressed", "Vitamin C source", "No artificial colors"],
    nutrition: { calories: 100, fat: "0g", saturatedFat: "0g", cholesterol: "0mg", sodium: "5mg", carbs: "24g", fiber: "1g", sugar: "19g", addedSugar: "0g", protein: "1g", vitaminC: "70% DV", serving: "12 fl oz (355ml)" },
    benefits: ["Citrus-forward flavor", "Contains naturally occurring vitamin C", "A refreshing option for any time of day"],
  },
  {
    id: "green", number: "03", name: "Green Blend", subtitle: "THE FRESH ONE",
    description: "Cool cucumber, garden mint and a squeeze of lime come together in a light, refreshing blend.",
    image: "/images/hero-green-transparent.webp", color: "#63852c", background: "#e8eddc", price: 4.99,
    ingredients: ["Organic cucumber", "Fresh lime", "Garden mint", "Filtered water"],
    highlights: ["0g added sugar", "Cold-pressed", "Plant-based"],
    nutrition: { calories: 45, fat: "0g", saturatedFat: "0g", cholesterol: "0mg", sodium: "25mg", carbs: "10g", fiber: "1g", sugar: "5g", addedSugar: "0g", protein: "1g", vitaminC: "15% DV", serving: "12 fl oz (355ml)" },
    benefits: ["A crisp cucumber-led taste", "Mint brings a cooling finish", "No added sugar in this demo formulation"],
  },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
