import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Customer, Operator, Product } from "./models";
import { OperatorSectorEnum } from "src/common/enums";

@Injectable()
export class OperatorRepository {
    constructor(@InjectModel(Operator) private readonly model: typeof Operator) {}

    create(data: any) {
        return this.model.create(data);
    }

    findAll() {
        return this.model.findAll();
    }

    findAllBySector(sector: OperatorSectorEnum) {
        return this.model.findAll({ where: { sector } });
    }

    findOne(where: { id?: number; name?: string }) {
        return this.model.findOne({
            where,
            include: [{ model: Product }],
        });
    }
}

@Injectable()
export class ProductRepository {
    constructor(@InjectModel(Product) private readonly model: typeof Product) {}

    create(data: any) {
        return this.model.create(data);
    }

    findAll() {
        return this.model.findAll();
    }

    findAllByOperator(operatorId: number) {
        return this.model.findAll({ where: { operatorId } });
    }

    findOne(where: any) {
        return this.model.findOne({ where });
    }
}

@Injectable()
export class CustomerRepository {
    constructor(@InjectModel(Customer) private readonly model: typeof Customer) {}

    create(data: any) {
        return this.model.create(data);
    }

    findAll() {
        return this.model.findAll();
    }

    findOne(where: { id?: number; deviceNumber?: string; operatorId?: number }) {
        return this.model.findOne({
            where,
            attributes: ["fullname", "address", "deviceNumber"],
            include: [{ model: Operator, attributes: ["name", "sector", "desc"] }],
        });
    }
}
