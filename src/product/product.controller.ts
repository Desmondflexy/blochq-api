import { Body, Controller, Get, Param, Post, Put, Query } from "@nestjs/common";
import { ProductService } from "./product.service";
import { CreateProductDto, ProductQueryDto, UpdateProductDto } from "src/common/dtos";

@Controller("products")
export class ProductController {
    constructor(private readonly productService: ProductService) {}

    @Post()
    createProduct(@Body() body: CreateProductDto) {
        return this.productService.create(body);
    }

    @Get()
    fetchAllProduct(@Query() query: ProductQueryDto) {
        return this.productService.findAll(query.operator);
    }

    @Get(":id")
    getProductById(@Param("id") id: number) {
        return this.productService.getProductById(id);
    }

    @Put(":id")
    editProductDetails(@Param("id") id: number, @Body() body: UpdateProductDto) {
        return this.productService.editProductDetails(id, body);
    }
}
