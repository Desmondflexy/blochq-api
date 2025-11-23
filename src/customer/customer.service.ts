import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { CreateCustomerDto, ValidateCustomerDto } from "src/common/dtos";
import { OperatorSectorEnum } from "src/common/enums";
import { generateNDigits } from "src/common/utils";
import type { Customer } from "src/database/models";
import { CustomerRepository, OperatorRepository } from "src/database/repositories";

@Injectable()
export class CustomerService {
    constructor(
        private readonly customerRepo: CustomerRepository,
        private readonly operatorRepo: OperatorRepository,
    ) {}

    async createCustomer(data: CreateCustomerDto) {
        const operator = await this.operatorRepo.findOne({ name: data.operatorName });
        if (!operator) throw new NotFoundException("Operator not found");

        let deviceNumber: string;
        if (operator.sector === OperatorSectorEnum.ELECTRICITY) {
            deviceNumber = await this.generateDeviceId(12, operator.id);
            if (!data.address) throw new BadRequestException("customer address is required");
        } else {
            deviceNumber = await this.generateDeviceId(10, operator.id);
        }
        return this.customerRepo.create({ ...data, deviceNumber, operatorId: operator.id });
    }

    private async generateDeviceId(n: number, operatorId: number) {
        let deviceNumber: string;
        let found: Customer | null;
        do {
            deviceNumber = generateNDigits(n);
            found = await this.customerRepo.findOne({ deviceNumber, operatorId });
        } while (found);
        return deviceNumber;
    }

    async fetchCustomerInfo(operatorId: number, query: ValidateCustomerDto) {
        const operator = await this.operatorRepo.findOne({ id: operatorId });
        if (!operator) throw new NotFoundException("Customer not found");
        const customer = await this.customerRepo.findOne({
            deviceNumber: query.deviceNumber,
            operatorId: operator.id,
        });
        if (!customer) throw new NotFoundException("Customer not found");
        return customer;
    }
}
