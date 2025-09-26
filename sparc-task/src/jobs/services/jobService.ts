import { IJob } from '../../models/Job';
import Job from '../../models/Job';

export interface CreateJobData {
  title: string;
  description: string;
  company: string;
  location: string;
  tags: string[];
  author: string;
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
}

export interface JobFilters {
  name?: string;
  tags?: string;
  author?: string;
}

export class JobService {
  async createJob(jobData: CreateJobData): Promise<IJob> {
    try {
      const job = new Job(jobData);
      return await job.save();
    } catch (error) {
      throw new Error(`Failed to create job: ${error}`);
    }
  }

  async getJobs(filters: JobFilters = {}): Promise<IJob[]> {
    try {
      const query: any = {};

      if (filters.name) {
        query.title = { $regex: filters.name, $options: 'i' };
      }

      if (filters.tags) {
        query.tags = { $in: [new RegExp(filters.tags, 'i')] };
      }

      if (filters.author) {
        query.author = { $regex: filters.author, $options: 'i' };
      }

      return await Job.find(query).sort({ createdAt: -1 });
    } catch (error) {
      throw new Error(`Failed to get jobs: ${error}`);
    }
  }

  async deleteJob(id: string): Promise<boolean> {
    try {
      const result = await Job.findByIdAndDelete(id);
      return result !== null;
    } catch (error) {
      throw new Error(`Failed to delete job: ${error}`);
    }
  }
}
