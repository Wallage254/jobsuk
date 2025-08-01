import { type Job, type InsertJob, type Review, type InsertReview, type Message, type InsertMessage, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Job methods
  getJobs(filters?: {
    keyword?: string;
    location?: string;
    category?: string;
    featured?: boolean;
    active?: boolean;
  }): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, job: Partial<InsertJob>): Promise<Job | undefined>;
  deleteJob(id: string): Promise<boolean>;

  // Review methods
  getReviews(approved?: boolean): Promise<Review[]>;
  getReview(id: string): Promise<Review | undefined>;
  createReview(review: InsertReview): Promise<Review>;
  updateReview(id: string, review: Partial<Review>): Promise<Review | undefined>;
  deleteReview(id: string): Promise<boolean>;
  getAverageRating(): Promise<number>;
  getRatingBreakdown(): Promise<{ [key: number]: number }>;

  // Message methods
  getMessages(filters?: { read?: boolean; archived?: boolean }): Promise<Message[]>;
  getMessage(id: string): Promise<Message | undefined>;
  createMessage(message: InsertMessage): Promise<Message>;
  updateMessage(id: string, message: Partial<Message>): Promise<Message | undefined>;
  deleteMessage(id: string): Promise<boolean>;

  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private jobs: Map<string, Job>;
  private reviews: Map<string, Review>;
  private messages: Map<string, Message>;
  private users: Map<string, User>;

  constructor() {
    this.jobs = new Map();
    this.reviews = new Map();
    this.messages = new Map();
    this.users = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize with sample data
    const sampleJobs: Job[] = [
      {
        id: "1",
        title: "Senior Software Engineer",
        company: "TechCorp UK",
        location: "London, UK",
        category: "Technology",
        type: "Full-time",
        salary: "£55,000 - £75,000",
        description: "Join our innovative team building next-generation software solutions. We're looking for experienced developers passionate about creating scalable applications.",
        requirements: "5+ years experience in software development, proficiency in React, Node.js, experience with cloud platforms",
        benefits: "Remote working, health insurance, pension scheme, 25 days holiday",
        skills: ["React", "Node.js", "AWS", "Remote Friendly"],
        featured: true,
        active: true,
        postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        id: "2",
        title: "Marketing Manager",
        company: "BrandForce Ltd",
        location: "Manchester, UK",
        category: "Marketing",
        type: "Full-time",
        salary: "£35,000 - £45,000",
        description: "Lead marketing campaigns for exciting consumer brands. Experience with digital marketing and team management required.",
        requirements: "3+ years marketing experience, digital marketing expertise, team leadership skills",
        benefits: "Performance bonus, professional development budget, flexible hours",
        skills: ["Digital Marketing", "Team Leadership", "Campaign Management"],
        featured: false,
        active: true,
        postedDate: new Date(Date.now() - 5 * 60 * 60 * 1000),
      },
      {
        id: "3",
        title: "NHS Registered Nurse",
        company: "Royal Edinburgh Hospital",
        location: "Edinburgh, Scotland",
        category: "Healthcare",
        type: "Full-time",
        salary: "£28,000 - £35,000",
        description: "Join our dedicated healthcare team providing exceptional patient care. Full-time permanent position with excellent benefits.",
        requirements: "NMC registration, nursing qualification, compassionate patient care approach",
        benefits: "NHS pension, professional development, flexible shifts",
        skills: ["Patient Care", "NMC Registered", "Healthcare"],
        featured: true,
        active: true,
        postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ];

    const sampleReviews: Review[] = [
      {
        id: "1",
        name: "Sarah M.",
        location: "London, UK",
        rating: 5,
        comment: "Found my dream job through CrownOpportunities! The platform is incredibly user-friendly, and the job matching algorithm really works. Within 2 weeks of signing up, I had 5 interviews lined up. The quality of employers on this platform is exceptional. Highly recommend to anyone looking for career opportunities in the UK!",
        userType: "job_seeker",
        approved: true,
        helpful: 23,
        createdDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
      },
      {
        id: "2",
        name: "MarkJ_Recruiter",
        location: "Manchester, UK",
        rating: 5,
        comment: "As a recruiter, I've tried many job boards, but CrownOpportunities stands out. The quality of candidates is exceptional, and their screening process saves us so much time. The analytics dashboard helps us track our job postings' performance, and the customer support team is always responsive. It's become our go-to platform for finding top talent.",
        userType: "employer",
        approved: true,
        helpful: 18,
        createdDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      },
      {
        id: "3",
        name: "Anonymous",
        location: "Birmingham, UK",
        rating: 4,
        comment: "Great platform overall! Found several good opportunities and the application process is streamlined. The job alerts feature is particularly useful - I get notified immediately when relevant positions are posted. Only suggestion would be to add salary transparency for all listings, but that's more on the employers. Definitely recommend for UK job hunting.",
        userType: "job_seeker",
        approved: true,
        helpful: 7,
        createdDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      },
    ];

    // Add sample data
    sampleJobs.forEach(job => this.jobs.set(job.id, job));
    sampleReviews.forEach(review => this.reviews.set(review.id, review));

    // Create default admin user
    const adminUser: User = {
      id: randomUUID(),
      username: "admin",
      password: "admin123", // In production, this should be hashed
      role: "admin",
    };
    this.users.set(adminUser.id, adminUser);
  }

  // Job methods
  async getJobs(filters?: {
    keyword?: string;
    location?: string;
    category?: string;
    featured?: boolean;
    active?: boolean;
  }): Promise<Job[]> {
    let jobs = Array.from(this.jobs.values());

    if (filters) {
      if (filters.active !== undefined) {
        jobs = jobs.filter(job => job.active === filters.active);
      }
      if (filters.featured !== undefined) {
        jobs = jobs.filter(job => job.featured === filters.featured);
      }
      if (filters.keyword) {
        const keyword = filters.keyword.toLowerCase();
        jobs = jobs.filter(job =>
          job.title.toLowerCase().includes(keyword) ||
          job.company.toLowerCase().includes(keyword) ||
          job.description.toLowerCase().includes(keyword)
        );
      }
      if (filters.location && filters.location !== "All UK Locations") {
        jobs = jobs.filter(job => job.location.toLowerCase().includes(filters.location!.toLowerCase()));
      }
      if (filters.category && filters.category !== "All Categories") {
        jobs = jobs.filter(job => job.category === filters.category);
      }
    }

    return jobs.sort((a, b) => new Date(b.postedDate || 0).getTime() - new Date(a.postedDate || 0).getTime());
  }

  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async createJob(insertJob: InsertJob): Promise<Job> {
    const id = randomUUID();
    const job: Job = {
      ...insertJob,
      id,
      postedDate: new Date(),
      featured: insertJob.featured ?? false,
      active: insertJob.active ?? true,
    };
    this.jobs.set(id, job);
    return job;
  }

  async updateJob(id: string, jobUpdate: Partial<InsertJob>): Promise<Job | undefined> {
    const existing = this.jobs.get(id);
    if (!existing) return undefined;

    const updated: Job = { ...existing, ...jobUpdate };
    this.jobs.set(id, updated);
    return updated;
  }

  async deleteJob(id: string): Promise<boolean> {
    return this.jobs.delete(id);
  }

  // Review methods
  async getReviews(approved?: boolean): Promise<Review[]> {
    let reviews = Array.from(this.reviews.values());
    
    if (approved !== undefined) {
      reviews = reviews.filter(review => review.approved === approved);
    }

    return reviews.sort((a, b) => new Date(b.createdDate || 0).getTime() - new Date(a.createdDate || 0).getTime());
  }

  async getReview(id: string): Promise<Review | undefined> {
    return this.reviews.get(id);
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = {
      ...insertReview,
      id,
      approved: false,
      helpful: 0,
      createdDate: new Date(),
    };
    this.reviews.set(id, review);
    return review;
  }

  async updateReview(id: string, reviewUpdate: Partial<Review>): Promise<Review | undefined> {
    const existing = this.reviews.get(id);
    if (!existing) return undefined;

    const updated: Review = { ...existing, ...reviewUpdate };
    this.reviews.set(id, updated);
    return updated;
  }

  async deleteReview(id: string): Promise<boolean> {
    return this.reviews.delete(id);
  }

  async getAverageRating(): Promise<number> {
    const approvedReviews = Array.from(this.reviews.values()).filter(r => r.approved);
    if (approvedReviews.length === 0) return 0;
    
    const sum = approvedReviews.reduce((acc, review) => acc + review.rating, 0);
    return Number((sum / approvedReviews.length).toFixed(1));
  }

  async getRatingBreakdown(): Promise<{ [key: number]: number }> {
    const approvedReviews = Array.from(this.reviews.values()).filter(r => r.approved);
    const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    
    approvedReviews.forEach(review => {
      breakdown[review.rating as keyof typeof breakdown]++;
    });

    const total = approvedReviews.length;
    if (total === 0) return breakdown;

    // Convert to percentages
    Object.keys(breakdown).forEach(key => {
      const rating = Number(key) as keyof typeof breakdown;
      breakdown[rating] = Math.round((breakdown[rating] / total) * 100);
    });

    return breakdown;
  }

  // Message methods
  async getMessages(filters?: { read?: boolean; archived?: boolean }): Promise<Message[]> {
    let messages = Array.from(this.messages.values());

    if (filters) {
      if (filters.read !== undefined) {
        messages = messages.filter(msg => msg.read === filters.read);
      }
      if (filters.archived !== undefined) {
        messages = messages.filter(msg => msg.archived === filters.archived);
      }
    }

    return messages.sort((a, b) => new Date(b.createdDate || 0).getTime() - new Date(a.createdDate || 0).getTime());
  }

  async getMessage(id: string): Promise<Message | undefined> {
    return this.messages.get(id);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      read: false,
      archived: false,
      createdDate: new Date(),
    };
    this.messages.set(id, message);
    return message;
  }

  async updateMessage(id: string, messageUpdate: Partial<Message>): Promise<Message | undefined> {
    const existing = this.messages.get(id);
    if (!existing) return undefined;

    const updated: Message = { ...existing, ...messageUpdate };
    this.messages.set(id, updated);
    return updated;
  }

  async deleteMessage(id: string): Promise<boolean> {
    return this.messages.delete(id);
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      role: insertUser.role || "admin"
    };
    this.users.set(id, user);
    return user;
  }
}

export const storage = new MemStorage();
