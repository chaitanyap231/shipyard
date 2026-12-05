export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner Kayak",
    price: 499,
    category: "Watercraft",
    description: "Lightweight touring kayak built for coastal waters and calm lakes.",
    inStock: true,
  },
  {
    id: "harbor-lantern",
    name: "Brass Harbor Lantern",
    price: 85,
    category: "Lighting",
    description: "Weather-resistant solid brass storm lantern with warm LED filament.",
    inStock: true,
  },
  {
    id: "mariner-compass",
    name: "Mariner Pocket Compass",
    price: 64,
    category: "Navigation",
    description: "Liquid-filled precision compass housed in an engraved teak case.",
    inStock: true,
  },
  {
    id: "deck-duffel",
    name: "Waterproof Deck Duffel",
    price: 120,
    category: "Gear",
    description: "45L welded-seam dry bag that keeps essentials bone-dry in rough seas.",
    inStock: true,
  },
  {
    id: "tide-chronograph",
    name: "Tide Chronograph Watch",
    price: 240,
    category: "Instruments",
    description: "200m water-resistant stainless watch with dual-hemisphere tide tracker.",
    inStock: false,
  },
  {
    id: "rigging-knife",
    name: "Splicer Rigging Knife",
    price: 55,
    category: "Tools",
    description: "Serrated marine-grade steel blade with locking marlinspike.",
    inStock: true,
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}