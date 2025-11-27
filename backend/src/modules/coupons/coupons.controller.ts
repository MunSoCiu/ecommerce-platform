import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { CouponsService } from "./coupons.service";
import { Roles } from "../../common/decorators/roles.decorator";
import { RolesGuard } from "../auth/guards/roles.guard";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { Public } from "../../common/decorators/public.decorator";

@ApiTags("Coupons")
@Controller("coupons")
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  @Public()
  @Get()
  getAll() {
    return this.couponsService.findAll();
  }

  @Public()
  @Get("validate/:code")
  validate(@Param("code") code: string) {
    return this.couponsService.validateCoupon(code);
  }

  @Roles("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Post()
  create(
    @Body() body: { code: string; discountPercent: number; expiresAt: Date }
  ) {
    return this.couponsService.create(
      body.code,
      body.discountPercent,
      new Date(body.expiresAt)
    );
  }

  @Roles("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Patch(":id/deactivate")
  deactivate(@Param("id") id: number) {
    return this.couponsService.deactivate(id);
  }
}
