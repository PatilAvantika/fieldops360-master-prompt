export type UserRole = 'admin' | 'team_leader' | 'staff' | 'volunteer';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarUrl?: string;
  volunteerHours: number;
  tasksCompleted: number;
  badges: Badge[];
  skills: string[];
  createdAt: Date;
}

export interface Badge {
  id: string;
  code: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  criteria: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  location: Location;
  scheduledAt: Date;
  estimatedDuration: number; // minutes
  requiredVolunteers: number;
  assignedUsers: User[];
  resources: Resource[];
  customFields?: CustomField[];
  createdBy: string;
  projectId: string;
  createdAt: Date;
}

export type TaskType = 'cleanup' | 'plantation' | 'awareness' | 'survey' | 'waste_collection';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

export interface Location {
  lat: number;
  lng: number;
  address: string;
  name?: string;
}

export interface Resource {
  id: string;
  name: string;
  quantity: number;
  unit: string;
}

export interface CustomField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'checkbox';
  value?: string | number | boolean;
  options?: string[];
}

export interface Attendance {
  id: string;
  userId: string;
  taskId: string;
  checkInAt: Date;
  checkOutAt?: Date;
  checkInLocation: Location;
  checkOutLocation?: Location;
  checkInPhotoUrl: string;
  checkOutPhotoUrl?: string;
  authStatus: 'pending' | 'verified' | 'failed';
  authResult?: ImageAuthResult;
  totalHours?: number;
}

export interface ImageAuthResult {
  id: string;
  faceMatch: boolean;
  fraudDetected: boolean;
  screenshotDetected: boolean;
  gpsVerified: boolean;
  confidence: number;
}

export interface Report {
  id: string;
  taskId: string;
  submittedBy: string;
  beforePhotoUrl: string;
  afterPhotoUrl: string;
  wasteKg?: number;
  wasteType?: string[];
  saplingSpecies?: string;
  saplingCount?: number;
  areaCleaned?: number; // sq meters
  peopleEducated?: number;
  notes?: string;
  status: 'draft' | 'submitted' | 'reviewed' | 'approved';
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  location: Location;
  startDate: Date;
  endDate?: Date;
  status: 'active' | 'completed' | 'paused';
  totalWasteCollected: number;
  totalVolunteerHours: number;
  totalTasks: number;
}

export interface DailyStats {
  date: Date;
  wasteCollected: number;
  volunteersActive: number;
  tasksCompleted: number;
  hoursContributed: number;
  saplings: number;
  areasCleaned: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'task' | 'badge' | 'leave' | 'report' | 'system';
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}
