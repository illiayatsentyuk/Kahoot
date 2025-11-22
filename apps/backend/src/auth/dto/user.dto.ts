import { Expose, Transform } from "class-transformer";
import { Role } from "src/enum/role.enum";

export class UserDto {
    @Expose()
    @Transform(({obj}) => {
        return{
            id: obj.user.id,
            email: obj.user.email,
            name: obj.user.name,
            role: obj.user.role,
        }
    })
    user: {
        id: number;
        email: string;
        name: string;
        role: Role;
    };

    @Expose()
    message: string;

    @Expose()
    role: Role;
}