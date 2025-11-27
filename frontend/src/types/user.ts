export interface User {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
}
export interface Admin extends User {
  role: "admin";
  adminSince: Date;
}
export interface RegularUser extends User {
  role: "user";
  membershipLevel: "bronze" | "silver" | "gold";
}
