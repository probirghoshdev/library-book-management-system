export interface IUser {
  id: string;
  username: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
  role: 'member' | 'admin';
  isActive: boolean;
  lastLogin?: Date;
}
