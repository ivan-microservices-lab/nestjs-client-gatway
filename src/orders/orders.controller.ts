import { Controller, Get, Post, Body, Param, Inject, Query, ParseUUIDPipe, Patch } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { ORDERS_SERVICE } from '../config';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { OrderPaginationDto } from './dto/order.pagination.dto';
import { firstValueFrom } from 'rxjs';
import { StatusDto } from './dto/status.dto';

@Controller('orders')
export class OrdersController {
  constructor(@Inject(ORDERS_SERVICE) private readonly ordersClient: ClientProxy) {}

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersClient.send('createOrder', createOrderDto)
  }

  @Get()
  findAll(@Query() paginationDto: OrderPaginationDto) {
    return this.ordersClient.send('findAllOrders', paginationDto)
  }

  @Get(':id')
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    try{
      const order = await firstValueFrom(
        this.ordersClient.send('findOneOrder', {id})
      );
      return order;
    } catch(error: any){
      throw new RpcException(error);
    }
    
  }


  @Patch(':id')
  async changeStatus(@Param('id', ParseUUIDPipe) id: string, @Body() statusDto: StatusDto){
    try{
      const order = await firstValueFrom(
        this.ordersClient.send('changeOrderStatus', {id: id, status: statusDto.status})
      );
      return order;
    } catch(error: any){
      throw new RpcException(error);
    }
  }


}
