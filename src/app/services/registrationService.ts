import { mockApiCall, ApiResponse } from './api';
import { MemberApplication } from '../types/member';

/**
 * Submit a member registration application
 * In production, this would call: POST /api/applications
 */
export async function submitMemberApplication(
  application: Omit<MemberApplication, 'status' | 'submittedAt'>
): Promise<ApiResponse<{ applicationId: string }>> {
  // Simulate API call
  await mockApiCall(null, 500);

  // In production, this would send data to the backend
  // For now, we'll just simulate a successful response
  const applicationId = `app_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // Store in localStorage for demo purposes
  const existingApplications = JSON.parse(
    localStorage.getItem('memberApplications') || '[]'
  );

  const fullApplication: MemberApplication = {
    ...application,
    status: 'pending',
    submittedAt: new Date(),
  };

  existingApplications.push(fullApplication);
  localStorage.setItem('memberApplications', JSON.stringify(existingApplications));

  return {
    success: true,
    data: { applicationId },
    message: 'Application submitted successfully',
  };
}

/**
 * Get all applications (admin function)
 * In production, this would call: GET /api/applications
 */
export async function getApplications(): Promise<MemberApplication[]> {
  await mockApiCall(null);

  const applications = JSON.parse(
    localStorage.getItem('memberApplications') || '[]'
  );

  return applications;
}

/**
 * Upload member photos
 * In production, this would call: POST /api/upload
 */
export async function uploadMemberPhotos(
  files: File[]
): Promise<ApiResponse<{ urls: string[] }>> {
  await mockApiCall(null, 1000);

  // Simulate file upload - in production, this would upload to cloud storage
  const urls = files.map(
    (file, index) => `https://storage.example.com/members/${Date.now()}_${index}_${file.name}`
  );

  return {
    success: true,
    data: { urls },
    message: 'Photos uploaded successfully',
  };
}
