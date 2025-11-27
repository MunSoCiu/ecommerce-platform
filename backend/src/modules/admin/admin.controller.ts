import { Controller, Get, Put, Param, Body, UseGuards } from "@nestjs/common";

import { AdminService } from "./admin.service";
import { UpdateUserRoleDto } from "../admin/dto/update-role.dto";

import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "src/common/decorators/roles.decorator";

@Controller("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("admin")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("dashboard")
  getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get("users")
  getAllUsers() {
    return this.adminService.getAllUsers();
  }

  @Put("users/:id/role")
  updateUserRole(
    @Param("id") id: number,
    @Body() updateUserRoleDto: UpdateUserRoleDto
  ) {
    return this.adminService.updateUserRole(id, updateUserRoleDto.role);
  }
}
