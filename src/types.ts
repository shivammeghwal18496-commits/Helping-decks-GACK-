export interface ProgressUpdate {
  timestamp: string;
  statusText: string;
  updatedByLabel: string;
  message: string;
}

export interface Grievance {
  id: string;
  studentName: string;
  mobileNumber: string;
  department: 'Arts' | 'Fine Arts' | 'Other';
  year: string;
  subject: string;
  issueDetails: string;
  createdAt: string;
  status: 'pending' | 'progress' | 'resolved';
  progressUpdates: ProgressUpdate[];
  adminNotes?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'admission' | 'exam' | 'scholarship' | 'facilities' | 'general';
  isUrgent: boolean;
  publishedBy: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  phone: string;
  instagram?: string;
  whatsapp?: string;
  description: string;
  designationInHindi: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'admission' | 'exam' | 'scholarship' | 'facilities' | 'general';
}

export interface Suggestion {
  id: string;
  studentName?: string;
  mobileNumber?: string;
  text: string;
  createdAt: string;
}
