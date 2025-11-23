import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto, UpdateProductDto } from "src/common/dtos";
import { OperatorRepository, ProductRepository } from "src/database/repositories";

@Injectable()
export class ProductService {
    constructor(
        private readonly productRepo: ProductRepository,
        private readonly operatorRepo: OperatorRepository,
    ) {}

    async create(data: CreateProductDto) {
        const operator = await this.operatorRepo.findOne({ name: data.operatorName });
        if (!operator) throw new NotFoundException("Operator not found");
        const amountInKobo = data.fee * 100;
        const product = await this.productRepo.findOne({
            name: data.name,
            fee: amountInKobo || null,
            validity: data.validity || null,
            operatorId: operator.id,
        });
        if (product) throw new ConflictException("Product already exists");
        return this.productRepo.create({
            ...data,
            operatorId: operator.id,
            fee: amountInKobo || null,
        });
    }

    async findAll(operatorName: string) {
        if (operatorName) {
            const operator = await this.operatorRepo.findOne({ name: operatorName });
            if (!operator) throw new NotFoundException("Operator not found");
            return this.productRepo.findAllByOperator(operator.id);
        }
        return this.productRepo.findAll();
    }

    async getProductById(id: number) {
        const product = await this.productRepo.findOne({ id });
        if (!product) throw new NotFoundException("Product not found");
        return product;
    }

    async editProductDetails(id: number, data: UpdateProductDto) {
        const product = await this.getProductById(id);
        return product.update(data);
    }
}
