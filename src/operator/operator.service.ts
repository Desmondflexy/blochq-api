import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateOperatorDto, EditOperatorDto } from "src/common/dtos";
import { OperatorSectorEnum } from "src/common/enums";
import { OperatorRepository } from "src/database/repositories";

@Injectable()
export class OperatorService {
    constructor(private readonly operatorRepo: OperatorRepository) {}

    async findAll(sector: OperatorSectorEnum) {
        if (!sector) return this.operatorRepo.findAll();
        return this.operatorRepo.findAllBySector(sector);
    }

    async findOne(where: { id: number }) {
        const operator = await this.operatorRepo.findOne(where);
        if (!operator) throw new NotFoundException("Operator not found");
        return operator;
    }

    async create(data: CreateOperatorDto) {
        const operator = await this.operatorRepo.findOne({ name: data.name });
        if (operator) throw new ConflictException("Operator already exists");
        return this.operatorRepo.create(data);
    }

    async update(id: number, data: EditOperatorDto) {
        const operator = await this.findOne({ id });
        return operator.update(data);
    }

    async delete(id: number) {
        const operator = await this.findOne({ id });
        operator.destroy();
    }
}
