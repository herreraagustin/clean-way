export type Category = "cocina" | "bano" | "lavanderia" | "desinfectantes";

export interface Product {
    id: string;
    sku: string;
    name: string;
    category: Category;
    price: number;
    stock: number;
    image: string;
    description: string;
    specs: {
        content: string;
        activeIngredient: string;
        compatibleSurfaces: string;
        fragrance: string;
        freeOf: string;
    };
    usage: string;
    featured: boolean;
}

export const categoryLabels: Record<Category, string> = {
    cocina: "Cocina",
    bano: "Baño",
    lavanderia: "Lavandería",
    desinfectantes: "Desinfectantes",
};

export const categories: Category[] = [
    "cocina",
    "bano",
    "lavanderia",
    "desinfectantes",
];