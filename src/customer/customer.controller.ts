import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { CreateCustomerDto, ValidateCustomerDto } from "src/common/dtos";
import { CustomerService } from "./customer.service";

@Controller("customers")
export class CustomerController {
    constructor(private readonly customerService: CustomerService) {}

    @Post()
    createCustomer(@Body() data: CreateCustomerDto) {
        return this.customerService.createCustomer(data);
    }

    @Get("validate/:operatorId")
    validateCustomer(@Param("operatorId") operatorId: number, @Query() query: ValidateCustomerDto) {
        return this.customerService.fetchCustomerInfo(operatorId, query);
    }
}
