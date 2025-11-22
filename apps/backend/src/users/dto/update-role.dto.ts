import { IsEnum, IsNotEmpty } from 'class-validator';
import { Role } from 'src/enum/role.enum';

export class UpdateRoleDto {
  @IsEnum(Role, { message: 'Role must be one of: player, host, admin' })
  @IsNotEmpty()
  role: Role;
}

