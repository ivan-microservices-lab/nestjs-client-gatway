import { Body, Controller, Delete, Get, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { PRODUCT_SERVICE } from '../config';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { PaginationDto } from '../common/dto/pagination.dto';
import { firstValueFrom } from 'rxjs';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly productsClient: ClientProxy
  ) {}


  @Post()
  @ApiOperation({ summary: 'Crear producto', description: 'Crea un producto en el catálogo.' })
  async create(@Body() createProductDto: CreateProductDto){
    return await this.productsClient.send({cmd: 'create_product'}, createProductDto);
  }

  @Get()
  @ApiOperation({ summary: 'Crear producto', description: 'Crea un producto en el catálogo.' })
  @ApiQuery({ name: 'page', required: false, default: 1 })
  @ApiQuery({ name: 'limit', required: false, default: 10 })
  findAll(@Query() paginationDto: PaginationDto){
    return this.productsClient.send({cmd: 'find_all_products'}, paginationDto)
  }

  
  @Get(':id')
  @ApiParam({ name: 'id', description: 'ID del producto', example: '2' })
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
  @ApiParam({ name: 'id', description: 'ID del producto', example: '2' })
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
  @ApiParam({ name: 'id', description: 'ID del producto', example: '2' })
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
