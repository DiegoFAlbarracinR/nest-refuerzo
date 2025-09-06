import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';
import { v4 as Uuidv4 } from 'uuid';

@Injectable()
export class ProductsService {

  private products: Product[] = [];

  create(createProductDto: CreateProductDto) {
    const { name, description, price } = createProductDto;
    const product = new Product(
      Uuidv4(),
      name,
      description || '',
      price
    );
    this.products.push(product);
    return product;
  }

  findAll() {
    return this.products;
  }

  findOne(id: string): Product {
    const product = this.products.find(item => item.id === id);
        if (!product) {
          throw new NotFoundException(`Product with id ${id} not found`);
        }
        return product;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    const { id:__, ...rest } = updateProductDto;
    const product = this.findOne(id);
    const index = this.products.findIndex(item => item.id === id);
    this.products[index] = {
      ...product,
      ...rest
    };
    return this.products[index];
  }

  remove(id: string): Product {
    const product = this.findOne(id);
    this.products = this.products.filter(item => item.id !== id);
    return product;
  }
}
