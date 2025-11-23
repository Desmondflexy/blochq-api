import "./env.config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { AllExceptionsFilter } from "./common/filters";
import { LoggingInterceptor, ResponseFormatInterceptor } from "./common/interceptors";

const port = process.env.PORT ?? 3000;

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalFilters(new AllExceptionsFilter());
    app.useGlobalInterceptors(new LoggingInterceptor(), new ResponseFormatInterceptor());
    await app.listen(port);
}

bootstrap()
    .then(() => console.log(`App is running on port ${port}`))
    .catch((e) => console.error("App failed to start", e));
