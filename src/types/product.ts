export type AgeGroup = '0-12-bulan' | '1-3-tahun' | '4-6-tahun' | '7-12-tahun';

export type ClothingCategory = 'atasan' | 'bawahan' | 'setelan' | 'luaran';

export interface ProductVariant {
  id: string;
  colorName: string;
  colorHex: string;
  size: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  ageGroup: AgeGroup;
  category: ClothingCategory;
  description: string;
  material: string;
  careInstructions: string[];
  images: string[];
  isFeatured: boolean;
  variants: ProductVariant[];
}

export interface SizeGuideRow {
  size: string;
  ageRange: string;
  heightCm: string;
  weightKg: string;
  chestCm: string;
}