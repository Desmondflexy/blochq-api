import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { OperatorModule } from "./operator/operator.module";
import { DatabaseModule } from "./database/database.module";
import { ProductModule } from "./product/product.module";
import { CustomerModule } from "./customer/customer.module";

@Module({
    imports: [OperatorModule, DatabaseModule, ProductModule, CustomerModule],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
