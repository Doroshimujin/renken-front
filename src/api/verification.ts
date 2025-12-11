// src/api/verification.ts
import { api } from './client';

export type VerificationStatus = {
  id: number;
  is_verified: boolean;
  has_face_scan: boolean;
  has_document: boolean;
  has_trade_license: boolean;
  has_certifications: boolean;
};

export async function uploadFaceScan(faceScanData: any): Promise<void> {
  await api.post('/api/verification/face-scan', {
    faceScanData,
  });
}

export async function uploadDocument(
  documentType: string,
  documentData: any
): Promise<void> {
  await api.post('/api/verification/document', {
    documentType,
    documentData,
  });
}

export async function uploadTradeLicense(tradeLicenseUrl: string): Promise<void> {
  await api.post('/api/verification/trade-license', {
    tradeLicenseUrl,
  });
}

export async function uploadCertifications(certifications: any[]): Promise<void> {
  await api.post('/api/verification/certification', {
    certifications,
  });
}

export async function getVerificationStatus(): Promise<VerificationStatus> {
  const res = await api.get<{ status: VerificationStatus }>(
    '/api/verification/status'
  );
  return res.data.status;
}
