/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from "@nestjs/common";
import { map, Observable, tap } from "rxjs";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    private readonly logger = new Logger(LoggingInterceptor.name);

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const req = context.switchToHttp().getRequest();
        const { method, originalUrl } = req;
        const start = Date.now();

        this.logger.log(`📩 [REQUEST] ${method} ${originalUrl}`);

        return next.handle().pipe(
            tap({
                next: () => {
                    const duration = Date.now() - start;
                    this.logger.verbose(`✅ [RESPONSE] ${method} ${originalUrl} (${duration}ms)`);
                },
                error: (err) => {
                    const duration = Date.now() - start;
                    this.logger.error(`❌ [ERROR] ${method} ${originalUrl} (${duration}ms): ${err.message}`);
                },
            }),
        );
    }
}

@Injectable()
export class ResponseFormatInterceptor implements NestInterceptor {
    intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
        return next.handle().pipe(
            map((data) => {
                if (data && data.success !== undefined) return data;

                return {
                    success: true,
                    data: data?.data ?? data,
                };
            }),
        );
    }
}
