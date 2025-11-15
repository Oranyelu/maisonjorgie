import type { Product, Collection } from './types';

export const mockProducts: Product[] = [
  {
    id: 'prod_1',
    name: "'Éclat' Silk Blouse",
    slug: 'eclat-silk-blouse',
    price: 250,
    description: 'A timeless silk blouse with a delicate sheen, perfect for any occasion.',
    images: ['product-1-img-1'],
    category: "Women's Tops",
    isFeatured: true,
  },
  {
    id: 'prod_2',
    name: "'Rive Gauche' Trousers",
    slug: 'rive-gauche-trousers',
    price: 320,
    description: 'Perfectly tailored wide-leg trousers in a luxurious wool blend.',
    images: ['product-2-img-1'],
    category: "Women's Bottoms",
    isFeatured: true,
  },
  {
    id: 'prod_3',
    name: "'Ciel' Cashmere Sweater",
    slug: 'ciel-cashmere-sweater',
    price: 450,
    description: 'An exceptionally soft cashmere sweater in a serene sky blue.',
    images: ['product-3-img-1'],
    category: "Knitwear",
    isFeatured: true,
  },
  {
    id: 'prod_4',
    name: "'Jardin' Floral Dress",
    slug: 'jardin-floral-dress',
    price: 580,
    description: 'A flowing midi dress with a romantic floral print, crafted from light cotton voile.',
    images: ['product-4-img-1'],
    category: "Dresses",
    isNew: true,
  },
  {
    id: 'prod_5',
    name: "'Homme' Linen Shirt",
    slug: 'homme-linen-shirt',
    price: 210,
    description: 'A classic men\'s linen shirt, breathable and effortlessly stylish.',
    images: ['product-5-img-1'],
    category: "Men's Shirts",
    isNew: true,
  },
  {
    id: 'prod_6',
    name: "'Voyage' Leather Tote",
    slug: 'voyage-leather-tote',
    price: 750,
    description: 'A spacious and elegant leather tote bag, designed for the modern traveller.',
    images: ['product-6-img-1'],
    category: "Accessories",
    isFeatured: true,
    isNew: true,
  },
];

export const mockCollections: Collection[] = [
    {
        id: 'coll_1',
        title: "Women's Collection",
        handle: 'women',
        image: 'collection-women',
    },
    {
        id: 'coll_2',
        title: "Men's Collection",
        handle: 'men',
        image: 'collection-men',
    },
    {
        id: 'coll_3',
        title: "Luxe Accessories",
        handle: 'accessories',
        image: 'collection-accessories',
    }
]
