import { Controller, Delete, Get, Inject, Param, Patch, Post, Query } from '@nestjs/common';
import { PRODUCT_SERVICE } from '../config';
import { ClientProxy } from '@nestjs/microservices';
import { PaginationDto } from '../common/dto/pagination.dto';

@Controller('products')
export class ProductsController {
  constructor(
    @Inject(PRODUCT_SERVICE) private readonly productsClient: ClientProxy
  ) {}


  @Post()
  create(){
    return 'crea un producto';
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto){
    return this.productsClient.send({cmd: 'find_all_products'}, paginationDto)
  }

  @Get(':id')
  findOne(@Param('id') id: string){
    return this.productsClient.send({cmd: 'find_one_product'}, {id: id})
  }

  @Delete(':id')
  delete(@Param('id') id: string){
    return `Eliminar ${+id}`;
  }

  @Patch(':id')
  update(@Param('id') id: string){
    return `Actualizar ${+id}`;
  }

}
