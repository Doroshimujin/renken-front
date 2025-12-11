import React, { useState } from 'react';
import { handleSignup, SignupForm } from '../api/auth';
import { loadMyQueueInfo } from '../api/queue';

const initialForm: SignupForm = {
  firstName: '',
  lastName: '',
  username: '',
  trade: '',
  email: '',
  phoneNumber: '',
  password: '',
  pin: '',
  turnstileToken: null,
};

export const SignupPage: React.FC = () => {
  const [form, setForm] = useState<SignupForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [queuePosition, setQueuePosition] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev: SignupForm) => ({ ...prev, [name]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await handleSignup(form);
      const info = await loadMyQueueInfo();
      setQueuePosition(info.position);
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 520, margin: '40px auto' }}>
      <h1>Join RekenPRO Beta Queue</h1>

      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input
          name="firstName"
          placeholder="First name"
          value={form.firstName}
          onChange={handleChange}
        />
        <input
          name="lastName"
          placeholder="Last name"
          value={form.lastName}
          onChange={handleChange}
        />
        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <input
          name="trade"
          placeholder="Trade (e.g. Electrician)"
          value={form.trade}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="phoneNumber"
          placeholder="Phone"
          value={form.phoneNumber}
          onChange={handleChange}
        />
        <input
          name="password"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        <input
          name="pin"
          placeholder="4–6 digit PIN"
          value={form.pin}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Joining...' : 'Join Queue'}
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: 8 }}>{error}</p>}

      {queuePosition !== null && (
        <p style={{ marginTop: 16 }}>
          Your queue position is: <strong>#{queuePosition}</strong>
        </p>
      )}
    </div>
  );
};
