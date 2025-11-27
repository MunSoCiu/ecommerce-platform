import { Controller, Get, Post, Param, UseGuards } from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { WishlistService } from "./wishlist.service";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { GetUser } from "../../common/decorators/user.decorator";

@ApiTags("Wishlist")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("wishlist")
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Get()
  getWishlist(@GetUser("id") userId: number) {
    return this.wishlistService.findAll(userId);
  }

  @Post(":productId")
  toggle(@GetUser("id") userId: number, @Param("productId") productId: number) {
    return this.wishlistService.toggle(userId, productId);
  }
}
