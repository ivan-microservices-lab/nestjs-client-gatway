import { Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { PRODUCT_SERVICE } from '../config';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { PaginationDto } from '../common/dto/pagination.dto';
import { firstValueFrom } from 'rxjs';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly productsClient: ClientProxy
  ) {}


  @Post()
  async create(@Body() createProductDto: CreateProductDto){
    return await this.productsClient.send({cmd: 'create_product'}, createProductDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.productsClient.send({cmd: 'find_all_products'}, paginationDto)
  }

  @Get(':id')
  async findOne(@Param('id') id: string){
    try{
      const product = await firstValueFrom(
        this.productsClient.send({cmd: 'find_one_product'}, {id: id})
      );
      return product;
    } catch(error: any){
      throw new RpcException(error);
    }
  }

  @Delete(':id')
  async delete(@Param('id') id: string){
    try{
      const product = await firstValueFrom(
        this.productsClient.send({cmd: 'delete_product'}, {id: id})
      );
      return product;
    } catch(error: any){
      throw new RpcException(error);
    }
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() updateProductDto: UpdateProductDto){
    try{
      const product = await firstValueFrom(
        this.productsClient.send({cmd: 'update_product'}, {
          id,
          ...updateProductDto
        })
      );
      return product;
    } catch(error: any){
      throw new RpcException(error);
    }
  }

}
