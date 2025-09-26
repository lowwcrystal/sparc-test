import { IUser } from '../../models/User';
import User from '../../models/User';

export interface CreateUserData {
  name: string;
  email: string;
  birthdate: Date;
}

export interface UserFilters {
  name?: string;
  email?: string;
  birthdate?: Date;
}

export class UserService {
  async createUser(userData: CreateUserData): Promise<IUser> {
    try {
      const user = new User(userData);
      return await user.save();
    } catch (error) {
      throw new Error(`Failed to create user: ${error}`);
    }
  }

  async getUserById(id: string): Promise<IUser | null> {
    try {
      return await User.findById(id);
    } catch (error) {
      throw new Error(`Failed to get user by ID: ${error}`);
    }
  }

  async getUsers(filters: UserFilters = {}): Promise<IUser[]> {
    try {
      const query: any = {};

      if (filters.name) {
        query.name = { $regex: filters.name, $options: 'i' };
      }

      if (filters.email) {
        query.email = { $regex: filters.email, $options: 'i' };
      }

      if (filters.birthdate) {
        const startOfDay = new Date(filters.birthdate);
        startOfDay.setHours(0, 0, 0, 0);
        
        const endOfDay = new Date(filters.birthdate);
        endOfDay.setHours(23, 59, 59, 999);
        
        query.birthdate = {
          $gte: startOfDay,
          $lte: endOfDay
        };
      }

      return await User.find(query).sort({ createdAt: -1 });
    } catch (error) {
      throw new Error(`Failed to get users: ${error}`);
    }
  }
}
