export interface Product {
  _id?: string;
  title: string;
  category: string;
  color: string;
  imageUrl: string;
  brand: string;
  price: number;
  discountPrice?: number;
  discountPercent?: number;
  size: {
    name: string;
    quantity: number;
  }[];
  quantity: number;
  isFavorite?: boolean;
  description: string;
}

export type Optional<T> = {
  [key in keyof T]?: T[key] | undefined;
};
