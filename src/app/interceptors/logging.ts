import { HttpInterceptorFn, HttpResponse } from "@angular/common/http";
import { tap } from "rxjs";
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
    const started = performance.now();
    return next(req).pipe(
        tap(
            {
                next: event => {
                    if(event instanceof HttpResponse){
                        console.log(`${req.method} 
                            ${req.urlWithParams}
                            ${event.status}
                            Took time ${(performance.now()-started).toFixed(0)}ms`)
                    }
                },
                error: () => console.log(
                    `${req.method}
            ${req.urlWithParams} FAILED 
            `
                )

            }
        )

    )
        ;
};