import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { AnalyticsService } from "./analytics.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RolesGuard } from "../auth/guards/roles.guard";
import { Roles } from "../../common/decorators/roles.decorator";

@ApiTags("Analytics")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("admin")
@Controller("analytics")
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get("overview")
  getOverview() {
    return this.analyticsService.getOverview();
  }

  @Get("revenue/monthly")
  getRevenueByMonth(@Query("year") year: number) {
    const y = year || new Date().getFullYear();
    return this.analyticsService.getRevenueByMonth(y);
  }

  @Get("products/top")
  getTopProducts(@Query("limit") limit: number) {
    return this.analyticsService.getTopProducts(limit);
  }

  @Get("users/new")
  getNewUsers(@Query("days") days: number) {
    return this.analyticsService.getNewUsers(days);
  }

  @Get("revenue/range")
  getRevenueRange(@Query("start") start: string, @Query("end") end: string) {
    return this.analyticsService.getRevenueBetween(start, end);
  }
}
