export interface Category {
    id: string;
    title: string;
    slug: string;
    parentID?: string;
}
export interface Product {
    id: number | string;
    image: string;
    title: string;
    author: string;
    price: string;
    condition: string;
    stock: number;
    summary: string;
    authorBio: string;
    reviews?: string;
    categoryIDs: string[];
}
