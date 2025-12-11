// src/api/queue.ts
import { api } from './client';

export type QueueEntry = {
  id: number;
  username: string;
  trade: string;
  position: number;
  queue_id: string;
};

export type UserQueueInfo = {
  id: number;
  username: string;
  trade: string;
  position: number;
  queue_id: string;
};

export async function loadQueue(): Promise<QueueEntry[]> {
  const res = await api.get<{ queue: QueueEntry[] }>('/api/queue');
  return res.data.queue;
}

export async function loadMyQueueInfo(): Promise<UserQueueInfo> {
  const res = await api.get<{ queue: UserQueueInfo }>('/api/queue/me');
  return res.data.queue;
}
