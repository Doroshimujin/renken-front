// src/pages/QueuePage.tsx
import React, { useEffect, useState } from 'react';
import { loadQueue, QueueEntry, loadMyQueueInfo } from '../api/queue';
import { demoBoostOnce, BoostType } from '../api/payments';
import { socket } from '../api/socket';

export const QueuePage: React.FC = () => {
  const [queue, setQueue] = useState<QueueEntry[]>([]);
  const [myPosition, setMyPosition] = useState<number | null>(null);
  const [loadingBoost, setLoadingBoost] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function refresh() {
    const q = await loadQueue();
    setQueue(q);
    try {
      const me = await loadMyQueueInfo();
      setMyPosition(me.position);
    } catch {
      // ignore if not logged in
    }
  }

  useEffect(() => {
    let isMounted = true;

    // initial load
    refresh();

    // live updates when backend emits "queue:update"
    socket.on('queue:update', async (newQueue: QueueEntry[]) => {
      if (!isMounted) return;
      setQueue(newQueue);
      try {
        const me = await loadMyQueueInfo();
        if (isMounted) setMyPosition(me.position);
      } catch {
        // ignore
      }
    });

    return () => {
      isMounted = false;
      socket.off('queue:update');
    };
  }, []);

  async function handleBoost(boostType: BoostType) {
    setLoadingBoost(true);
    setMessage(null);
    try {
      const result = await demoBoostOnce(boostType);
      setMessage(
        `Boost successful: #${result.positionBefore} → #${result.positionAfter}`
      );
      // backup refresh (in case socket missed)
      await refresh();
    } catch (err: any) {
      console.error(err);
      setMessage(err?.response?.data?.message || 'Boost failed');
    } finally {
      setLoadingBoost(false);
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '40px auto' }}>
      <h1>Live Queue</h1>

      {myPosition !== null && (
        <p>
          Your current position: <strong>#{myPosition}</strong>
        </p>
      )}

      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <button disabled={loadingBoost} onClick={() => handleBoost('BASIC')}>
          Basic Boost
        </button>
        <button disabled={loadingBoost} onClick={() => handleBoost('DOUBLE')}>
          Double Boost
        </button>
        <button disabled={loadingBoost} onClick={() => handleBoost('PRIORITY')}>
          Priority Boost
        </button>
        <button
          disabled={loadingBoost}
          onClick={() => handleBoost('VIP_TOP_20')}
        >
          VIP Top 20
        </button>
      </div>

      {message && <p>{message}</p>}

      <table
        border={1}
        cellPadding={4}
        cellSpacing={0}
        width="100%"
        style={{ marginTop: 16, borderCollapse: 'collapse' }}
      >
        <thead>
          <tr>
            <th>Position</th>
            <th>Queue ID</th>
            <th>Username</th>
            <th>Trade</th>
          </tr>
        </thead>
        <tbody>
          {queue.map((q: QueueEntry) => (
            <tr key={q.id}>
              <td>{q.position}</td>
              <td>{q.queue_id}</td>
              <td>{q.username}</td>
              <td>{q.trade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
