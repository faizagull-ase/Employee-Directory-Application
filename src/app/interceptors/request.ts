import { HttpInterceptorFn } from "@angular/common/http";

export const requestInterceptor: HttpInterceptorFn = (req,next)=>{
    const cloned = req.clone({
        setHeaders:{
            'X-Client':'employee-directory'
        }
    });
    return next(cloned);
}