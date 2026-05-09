export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
}

// Mock Database for now
export const catalog: Product[] = [
  {
    id: "p_1",
    name: "Nike Air Max",
    description: "Running shoes",
    price: 120,
    category: "shoes",
  },
  {
    id: "p_2",
    name: "Adidas Ultraboost",
    description: "Comfortable sneakers",
    price: 150,
    category: "shoes",
  },
  {
    id: "p_3",
    name: "Cotton T-Shirt",
    description: "Plain white tee",
    price: 20,
    category: "clothing",
  },
  {
    id: "p_4",
    name: "Denim Jeans",
    description: "Blue slim fit",
    price: 60,
    category: "clothing",
  },
];

export class CatalogService {
  static searchProducts(query: string): Product[] {
    const lowerQuery = query.toLowerCase();
    return catalog.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.category.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery),
    );
  }

  static getProductById(id: string): Product | undefined {
    return catalog.find((p) => p.id === id);
  }
}
