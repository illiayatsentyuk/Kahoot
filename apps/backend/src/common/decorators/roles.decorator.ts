import { SetMetadata } from '@nestjs/common';
import { Role } from 'src/enum/role.enum';

export const ROLES_KEY = 'roles';

/**
 * Decorator to protect routes with role-based access control
 * @param roles - Array of roles that are allowed to access the route
 * @example
 * @Roles(Role.HOST, Role.ADMIN)
 * @Get('create-quiz')
 * createQuiz() { ... }
 */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
