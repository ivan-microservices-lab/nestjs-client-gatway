import { IsEnum, IsOptional } from 'class-validator';
import { OrderStatus, OrderStatusList } from '../enum/order.enum';

export class StatusDto {
  @IsEnum(OrderStatusList, {
    message: 'valid options are: ' + OrderStatusList
  })
  status: OrderStatus;
}