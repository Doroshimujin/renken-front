// src/api/payments.ts
import { api } from './client';

export type BoostType = 'BASIC' | 'DOUBLE' | 'PRIORITY' | 'VIP_TOP_20';

export type StartBoostResponse = {
  clientSecret?: string;
  paymentIntentId: string;
  amountCents: number;
  currency: string;
  demo?: boolean;
};

export type ConfirmBoostResponse = {
  message: string;
  positionBefore: number;
  positionAfter: number;
};

export async function startBoost(
  boostType: BoostType
): Promise<StartBoostResponse> {
  const res = await api.post<StartBoostResponse>('/api/payments/create-intent', {
    boostType,
    turnstileToken: null, // demo: no real Turnstile
  });

  return res.data;
}

export async function confirmBoost(
  paymentIntentId: string,
  boostType: BoostType
): Promise<ConfirmBoostResponse> {
  const res = await api.post<ConfirmBoostResponse>('/api/payments/confirm', {
    paymentIntentId,
    boostType,
  });

  return res.data;
}

/**
 * DEMO convenience function:
 * 1. startBoost
 * 2. immediately confirm
 * For marketing demo, you can call this after showing a fake "Payment success" UI.
 */
export async function demoBoostOnce(
  boostType: BoostType
): Promise<ConfirmBoostResponse> {
  const { paymentIntentId } = await startBoost(boostType);
  const result = await confirmBoost(paymentIntentId, boostType);
  return result;
}
