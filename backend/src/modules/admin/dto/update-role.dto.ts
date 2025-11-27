import { IsEnum } from "class-validator";
import { Role } from "../../users/entities/user.entity";

export class UpdateUserRoleDto {
  @IsEnum(["admin", "user"], { message: "Role must be 'admin' or 'user'" })
  role!: Role;
}
