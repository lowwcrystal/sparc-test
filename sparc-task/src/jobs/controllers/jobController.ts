import { Request, Response } from 'express';
import { JobService, CreateJobData, JobFilters } from '../services/jobService';
import { validationResult } from 'express-validator';

export class JobController {
  private jobService: JobService;

  constructor() {
    this.jobService = new JobService();
  }

  createJob = async (req: Request, res: Response): Promise<void> => {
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

      const jobData: CreateJobData = {
        title: req.body.title,
        description: req.body.description,
        company: req.body.company,
        location: req.body.location,
        tags: req.body.tags || [],
        author: req.body.author,
        salary: req.body.salary
      };

      const job = await this.jobService.createJob(jobData);

      res.status(201).json({
        success: true,
        message: 'Job created successfully',
        data: job
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to create job',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  getJobs = async (req: Request, res: Response): Promise<void> => {
    try {
      const filters: JobFilters = {
        name: req.query.name as string,
        tags: req.query.tags as string,
        author: req.query.author as string
      };

      // Remove undefined values
      Object.keys(filters).forEach(key => {
        if (filters[key as keyof JobFilters] === undefined) {
          delete filters[key as keyof JobFilters];
        }
      });

      const jobs = await this.jobService.getJobs(filters);

      res.status(200).json({
        success: true,
        message: 'Jobs retrieved successfully',
        data: jobs,
        count: jobs.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to get jobs',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };

  deleteJob = async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Job ID is required'
        });
        return;
      }

      const deleted = await this.jobService.deleteJob(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Job not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Job deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Failed to delete job',
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };
}
