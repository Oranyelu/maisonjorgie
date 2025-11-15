export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  images: string[]; // image IDs from placeholder-images.json
  category: string;
  isFeatured?: boolean;
  isNew?: boolean;
};

export type Collection = {
  id: string;
  title: string;
  handle: string;
  image: string; // image ID
};
