import { Global, Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { Operator, Product, Customer } from "./models";
import { CustomerRepository, OperatorRepository, ProductRepository } from "./repositories";

export const MODELS = [Operator, Product, Customer];
export const REPOSITORIES = [OperatorRepository, ProductRepository, CustomerRepository];

@Global()
@Module({
    imports: [
        SequelizeModule.forRoot({
            dialect: "mysql",
            database: process.env.DB_NAME,
            host: process.env.DB_HOST,
            port: process.env.DB_PORT ? +process.env.DB_PORT : 3000,
            username: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            autoLoadModels: true,
            timezone: "+01:00",
            logging: false,
            retryAttempts: 1,
        }),
        SequelizeModule.forFeature(MODELS),
    ],
    providers: [...REPOSITORIES],
    exports: [...REPOSITORIES],
})
export class DatabaseModule {}
