import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth } from "@nestjs/swagger";
import { CartService } from "./cart.service";
import { AddToCartDto } from "./dto/add-to-cart.dto";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { GetUser } from "../../common/decorators/user.decorator";

@ApiTags("Cart")
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller("cart")
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  getCart(@GetUser("id") userId: number) {
    return this.cartService.getCart(userId);
  }

  @Post()
  addToCart(@GetUser("id") userId: number, @Body() dto: AddToCartDto) {
    return this.cartService.addToCart(userId, dto);
  }

  @Patch(":productId")
  updateQuantity(
    @GetUser("id") userId: number,
    @Param("productId") productId: number,
    @Body("quantity") quantity: number
  ) {
    return this.cartService.updateQuantity(userId, productId, quantity);
  }

  @Delete(":productId")
  removeFromCart(
    @GetUser("id") userId: number,
    @Param("productId") productId: number
  ) {
    return this.cartService.removeFromCart(userId, productId);
  }

  @Delete()
  clearCart(@GetUser("id") userId: number) {
    return this.cartService.clearCart(userId);
  }
}
