import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { OperatorSectorEnum } from "./enums";
import { Trim } from "./transformers";

export class CreateOperatorDto {
    @IsNotEmpty()
    @IsString()
    @Trim()
    name: string;

    @IsNotEmpty()
    @IsString()
    @IsEnum(OperatorSectorEnum)
    sector: OperatorSectorEnum;

    @IsNotEmpty()
    @IsString()
    @Trim()
    desc: string;
}

export class EditOperatorDto {
    @IsString()
    @IsOptional()
    @Trim()
    name?: string;

    @IsString()
    @IsOptional()
    @IsEnum(OperatorSectorEnum)
    sector?: OperatorSectorEnum;

    @IsString()
    @IsOptional()
    @Trim()
    description?: string;
}

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    @Trim()
    name: string;

    @IsNotEmpty()
    @IsNumber()
    @IsOptional()
    fee: number;

    @IsNotEmpty()
    @IsString()
    @Trim()
    @IsOptional()
    validity: string;

    @IsNotEmpty()
    @IsString()
    @Trim()
    operatorName: string;
}

export class ProductQueryDto {
    @Trim()
    @IsString()
    @IsOptional()
    operator: string;
}

export class OperatorsQueryDto {
    @Trim()
    @IsEnum(OperatorSectorEnum)
    @IsOptional()
    sector: OperatorSectorEnum;
}

export class UpdateProductDto {
    @IsNotEmpty()
    @IsString()
    @Trim()
    @IsOptional()
    name: string;

    @IsNotEmpty()
    @IsNumber()
    @IsOptional()
    fee: number;

    @IsNotEmpty()
    @IsString()
    @Trim()
    @IsOptional()
    validity: string;
}

export class CreateCustomerDto {
    @IsNotEmpty()
    @IsString()
    @Trim()
    fullname: string;

    @IsNotEmpty()
    @IsString()
    @Trim()
    @IsOptional()
    address: string;

    @IsNotEmpty()
    @IsString()
    @Trim()
    operatorName: string;
}

export class ValidateCustomerDto {
    @IsNotEmpty()
    @IsString()
    @Trim()
    deviceNumber: string;
}
