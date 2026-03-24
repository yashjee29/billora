export class CreateProductDto {
  productCode: string;
  name: string;
  category: string;
  salePrice: number;
  costPrice: number;
  openingStock?: number;
  reorderLevel?: number;
  unit?: string;
  status?: 'ACTIVE' | 'INACTIVE';
}
