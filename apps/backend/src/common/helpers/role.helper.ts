import { Role } from 'src/enum/role.enum';

/**
 * Helper functions for role management
 */
export class RoleHelper {
  /**
   * Check if a user has a specific role
   */
  static hasRole(userRole: Role, requiredRole: Role): boolean {
    return userRole === requiredRole;
  }

  /**
   * Check if a user has any of the specified roles
   */
  static hasAnyRole(userRole: Role, requiredRoles: Role[]): boolean {
    return requiredRoles.includes(userRole);
  }

  /**
   * Check if a user is an admin
   */
  static isAdmin(userRole: Role): boolean {
    return userRole === Role.ADMIN;
  }

  /**
   * Check if a user is a host (can create and host games)
   */
  static isHost(userRole: Role): boolean {
    return userRole === Role.HOST;
  }

  /**
   * Check if a user is a player
   */
  static isPlayer(userRole: Role): boolean {
    return userRole === Role.PLAYER;
  }

  /**
   * Check if a user can create quizzes (HOST or ADMIN)
   */
  static canCreateQuiz(userRole: Role): boolean {
    return userRole === Role.HOST || userRole === Role.ADMIN;
  }

  /**
   * Check if a user can host games (HOST or ADMIN)
   */
  static canHostGame(userRole: Role): boolean {
    return userRole === Role.HOST || userRole === Role.ADMIN;
  }

  /**
   * Check if a user can manage other users (ADMIN only)
   */
  static canManageUsers(userRole: Role): boolean {
    return userRole === Role.ADMIN;
  }

  /**
   * Get role hierarchy level (higher number = more permissions)
   */
  static getRoleLevel(role: Role): number {
    switch (role) {
      case Role.ADMIN:
        return 3;
      case Role.HOST:
        return 2;
      case Role.PLAYER:
        return 1;
      default:
        return 0;
    }
  }

  /**
   * Check if one role has higher or equal permissions than another
   */
  static hasHigherOrEqualRole(userRole: Role, compareRole: Role): boolean {
    return this.getRoleLevel(userRole) >= this.getRoleLevel(compareRole);
  }

  /**
   * Get all available roles
   */
  static getAllRoles(): Role[] {
    return [Role.PLAYER, Role.HOST, Role.ADMIN];
  }

  /**
   * Validate if a role string is a valid Role enum value
   */
  static isValidRole(role: string): role is Role {
    return Object.values(Role).includes(role as Role);
  }
}

