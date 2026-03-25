import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async createProduct(dto: CreateProductDto) {
    return this.prisma.product.create({
      data: {
        productCode: dto.productCode,
        name: dto.name,
        category: dto.category,
        salePrice: dto.salePrice,
        costPrice: dto.costPrice,
        openingStock: dto.openingStock ?? 0,
        reorderLevel: dto.reorderLevel ?? 0,
        unit: dto.unit ?? 'pcs',
        status: dto.status ?? 'ACTIVE',
      },
    });
  }

  async getProducts(page = 0, size = 100) {
    const safePage = Number.isFinite(page) && page >= 0 ? Math.floor(page) : 0;
    const safeSize = Number.isFinite(size) && size > 0 ? Math.floor(size) : 100;

    const [content, totalElements] = await Promise.all([
      this.prisma.product.findMany({
        orderBy: { createdAt: 'desc' },
        skip: safePage * safeSize,
        take: safeSize,
      }),
      this.prisma.product.count(),
    ]);

    return {
      content,
      page: safePage,
      size: safeSize,
      totalElements,
      totalPages: Math.max(1, Math.ceil(totalElements / safeSize)),
    };
  }

  async getProductById(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { productCode: id },
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async updateProduct(id: string, dto: UpdateProductDto) {
    await this.getProductById(id);

    return this.prisma.product.update({
      where: { productCode: id },
      data: dto,
    });
  }

  async deleteProduct(id: string) {
    await this.getProductById(id);

    await this.prisma.product.delete({ where: { productCode: id } });

    return {
      success: true,
      message: 'Product deleted successfully',
    };
  }
}
