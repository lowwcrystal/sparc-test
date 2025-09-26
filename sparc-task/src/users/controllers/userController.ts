import { Request, Response } from 'express';
import { UserService, CreateUserData, UserFilters } from '../services/userService';
import { validationResult } from 'express-validator';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  createUser = async (req: Request, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
        return;
      }

      const userData: CreateUserData = {
        name: req.body.name,
        email: req.body.email,
        birthdate: new Date(req.body.birthdate)
      };

      const user = await this.userService.createUser(userData);

      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to create user',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  getUserById = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'User ID is required'
        });
        return;
      }

      const user = await this.userService.getUserById(id);

      if (!user) {
        res.status(404).json({
          success: false,
          message: 'User not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'User retrieved successfully',
        data: user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to get user',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  getUsers = async (req: Request, res: Response): Promise<void> => {
    try {
      const filters: UserFilters = {
        name: req.query.name as string,
        email: req.query.email as string,
        birthdate: req.query.birthdate ? new Date(req.query.birthdate as string) : undefined
      };

      // Remove undefined values
      Object.keys(filters).forEach(key => {
        if (filters[key as keyof UserFilters] === undefined) {
          delete filters[key as keyof UserFilters];
        }
      });

      const users = await this.userService.getUsers(filters);

      res.status(200).json({
        success: true,
        message: 'Users retrieved successfully',
        data: users,
        count: users.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to get users',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };
}
