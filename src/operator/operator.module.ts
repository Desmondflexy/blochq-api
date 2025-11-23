import { Module } from "@nestjs/common";
import { OperatorController } from "./operator.controller";
import { OperatorService } from "./operator.service";

@Module({
    providers: [OperatorService],
    controllers: [OperatorController],
})
export class OperatorModule {}
