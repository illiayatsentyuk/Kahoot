import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_ROLES_KEY = 'isPublicRoles';

/**
 * Decorator to mark a route as public (skip role checking)
 * Use this when you want to skip the RolesGuard for specific routes
 * @example
 * @PublicRoles()
 * @Get('public-endpoint')
 * publicEndpoint() { ... }
 */
export const PublicRoles = () => SetMetadata(IS_PUBLIC_ROLES_KEY, true);

