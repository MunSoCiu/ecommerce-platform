import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { ReviewsService } from "./reviews.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { GetUser } from "../../common/decorators/user.decorator";
import { CreateReviewDto } from "./dto/create-review.dto";
import { RolesGuard } from "../auth/guards/roles.guard";

@ApiTags("Reviews")
@Controller("reviews")
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get("product/:productId")
  async getReviews(@Param("productId") productId: number) {
    return this.reviewsService.findAllForProduct(productId);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Post()
  async create(@GetUser("id") userId: number, @Body() dto: CreateReviewDto) {
    return this.reviewsService.create(userId, dto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Delete(":id")
  async remove(
    @Param("id") id: number,
    @GetUser("id") userId: number,
    @GetUser("role") role: string
  ) {
    return this.reviewsService.delete(id, userId, role);
  }
}
