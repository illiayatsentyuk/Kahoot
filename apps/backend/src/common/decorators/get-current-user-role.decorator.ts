import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Role } from 'src/enum/role.enum';

/**
 * Decorator to get the current user's role from the request
 * @example
 * @Get('profile')
 * getProfile(@GetCurrentUserRole() role: Role) {
 *   return `Your role is: ${role}`;
 * }
 */
export const GetCurrentUserRole = createParamDecorator(
  (data: undefined, context: ExecutionContext): Role => {
    const request = context.switchToHttp().getRequest();
    return request.user?.role;
  },
);

