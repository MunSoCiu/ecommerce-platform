import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt";
import { User } from "./entities/user.entity";
import { CreateUserDto } from "./dto/create-user.dto";

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  async findAll(): Promise<User[]> {
    return this.userRepo.find({
      select: ["id", "username", "email", "role", "avatar", "createdAt"],
    });
  }

  async findOne(id: number): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException("Không tìm thấy người dùng");
    return user;
  }

  async create(dto: CreateUserDto): Promise<User> {
    const hashed = await bcrypt.hash(dto.password, 10);
    const newUser = this.userRepo.create({ ...dto, password: hashed });
    return this.userRepo.save(newUser);
  }

  async updateProfile(id: number, data: Partial<User>): Promise<User> {
    const user = await this.findOne(id);
    Object.assign(user, data);
    return this.userRepo.save(user);
  }

  async remove(id: number, requesterRole: string): Promise<void> {
    const user = await this.findOne(id);
    if (requesterRole !== "admin" && user.role === "admin") {
      throw new ForbiddenException("Không thể xóa tài khoản admin khác");
    }
    await this.userRepo.remove(user);
  }
}
