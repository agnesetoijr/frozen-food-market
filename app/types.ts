export type Variant = {
    name: string;
    price: number;
};

export type Product = {
    id: string;
    name: string;
    description: string;
    category: string;
    image: string;
    variants: Variant[];
    themeColor: string;
};

export type CartItem = {
    productId: string;
    variantName: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
};
