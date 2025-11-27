export type Role = "admin" | "user";
export declare class User {
    id: number;
    username: string;
    email: string;
    password: string;
    role: Role;
    avatar?: string;
    createdAt: Date;
    updatedAt: Date;
}
