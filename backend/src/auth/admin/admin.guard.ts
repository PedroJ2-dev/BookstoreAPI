import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest()

    const admin = request.headers.admin;

    if(admin !== 'true'){
      throw new ForbiddenException('Apenas administradores podem deletar livros');
    }
    
    return true;
  }
}
