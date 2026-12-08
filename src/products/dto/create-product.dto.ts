import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsNumber, IsPositive, IsString, Min } from "class-validator";

export class CreateProductDto {
    @ApiProperty({
        description: 'Nombre del producto',
        example: 'Teclado mecánico',
    })
    @IsString()
    public name: string;

    @ApiProperty({
        description: 'Precio del producto',
        example: 100.99,
    })
    @IsNumber({
        maxDecimalPlaces: 4
    })
    @IsPositive()
    @Min(0)
    @Type( ()=> Number)
    public price: number;
}
