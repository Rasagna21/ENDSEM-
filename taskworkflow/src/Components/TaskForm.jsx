// Components/TaskForm.jsx
import React, { useState } from 'react';
import { STATUSES } from '../data/contracts';

export function TaskForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState(STATUSES.BACKLOG);
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, description, status, deadline });
    setTitle('');
    setDescription('');
    setStatus(STATUSES.BACKLOG);
    setDeadline('');
  };

  return (
    <section style={styles.card}>
      <h2 style={styles.title}>Create new task</h2>

      <form style={styles.form} onSubmit={handleSubmit}>
        <label style={styles.label}>
          <span style={styles.labelText}>Title</span>
          <input
            type="text"
            placeholder="Short task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={styles.input}
          />
        </label>

        <label style={styles.label}>
          <span style={styles.labelText}>Description</span>
          <textarea
            rows={3}
            placeholder="Optional details, acceptance criteria, etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ ...styles.input, ...styles.textarea }}
          />
        </label>

        <label style={styles.label}>
          <span style={styles.labelText}>Status</span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={styles.input}
          >
            <option value={STATUSES.BACKLOG}>Backlog</option>
            <option value={STATUSES.IN_PROGRESS}>In progress</option>
            <option value={STATUSES.REVIEW}>In review</option>
            <option value={STATUSES.DONE}>Done</option>
          </select>
        </label>

        <label style={styles.label}>
          <span style={styles.labelText}>Deadline Option</span>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            style={{ ...styles.input, colorScheme: 'dark' }}
          />
        </label>

        <div style={styles.actions}>
          <button type="submit" style={styles.buttonPrimary}>
            Create task
          </button>
        </div>
      </form>
    </section>
  );
}

/* Local “CSS” as JS style objects */
const styles = {
  card: {
    background:
      'radial-gradient(circle at top, rgba(59,130,246,0.18), transparent 55%), rgba(15,23,42,0.96)',
    borderRadius: 18,
    border: '1px solid rgba(148,163,184,0.45)',
    boxShadow: '0 24px 60px rgba(15,23,42,0.95)',
    padding: '1.5rem 1.75rem',
    marginTop: '0.75rem',
  },
  title: {
    margin: 0,
    marginBottom: '1rem',
    fontSize: '1.25rem',
    fontWeight: 600,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.9rem',
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    fontSize: '0.9rem',
  },
  labelText: {
    color: '#9ca3af',
    fontWeight: 500,
  },
  input: {
    borderRadius: 12,
    border: '1px solid rgba(148,163,184,0.7)',
    background: 'rgba(15,23,42,0.96)',
    color: '#e5e7eb',
    padding: '0.6rem 0.8rem',
    fontSize: '0.9rem',
    outline: 'none',
    transition:
      'border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease, transform 0.1s ease',
  },
  textarea: {
    minHeight: 90,
    resize: 'vertical',
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '0.35rem',
  },
  buttonPrimary: {
    borderRadius: 999,
    border: '1px solid rgba(37,99,235,0.9)',
    background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
    color: '#e5e7eb',
    fontSize: '0.9rem',
    padding: '0.5rem 1.2rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
  },
};
