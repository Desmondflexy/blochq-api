import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";
import { OperatorService } from "./operator.service";
import { CreateOperatorDto, EditOperatorDto, OperatorsQueryDto } from "src/common/dtos";

@Controller("operators")
export class OperatorController {
    constructor(private readonly operatorService: OperatorService) {}

    @Post()
    addOperator(@Body() body: CreateOperatorDto) {
        return this.operatorService.create(body);
    }

    @Get()
    getOperators(@Query() query: OperatorsQueryDto) {
        return this.operatorService.findAll(query.sector);
    }

    @Get(":id")
    getOperatorById(@Param("id") id: number) {
        return this.operatorService.findOne({ id });
    }

    @Put(":id")
    editOperator(@Param("id") id: number, @Body() body: EditOperatorDto) {
        return this.operatorService.update(id, body);
    }

    @Delete(":id")
    deleteOperator(@Param("id") id: number) {
        return this.operatorService.delete(id);
    }
}
