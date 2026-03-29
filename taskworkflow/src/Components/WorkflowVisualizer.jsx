// Components/WorkflowVisualizer.jsx
import React from 'react';
import { STATUSES, STATUS_ORDER } from '../data/contracts';

const COLUMN_TITLE = {
  [STATUSES.BACKLOG]: 'Backlog',
  [STATUSES.IN_PROGRESS]: 'In progress',
  [STATUSES.REVIEW]: 'In review',
  [STATUSES.DONE]: 'Done',
};

export function WorkflowVisualizer({ tasks, searchQuery, onStatusChange, userRole }) {
  const filteredTasks = tasks.filter(task => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return task.title.toLowerCase().includes(q) || (task.description && task.description.toLowerCase().includes(q));
  });

  const tasksByStatus = STATUS_ORDER.reduce((acc, status) => {
    acc[status] = filteredTasks.filter((t) => t.status === status);
    return acc;
  }, {});

  return (
    <section style={styles.card}>
      <h2 style={styles.title}>Workflow</h2>

      <div style={styles.board}>
        {STATUS_ORDER.map((status) => (
          <div key={status} style={styles.column}>
            <div style={styles.columnHeader}>
              <h3 style={styles.columnTitle}>{COLUMN_TITLE[status]}</h3>
              <span style={styles.columnCount}>
                {tasksByStatus[status].length} task
                {tasksByStatus[status].length === 1 ? '' : 's'}
              </span>
            </div>

            {tasksByStatus[status].length === 0 && (
              <p style={styles.emptyColumn}>No tasks</p>
            )}

            {tasksByStatus[status].map((task) => (
              <article key={task.id} style={styles.taskCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h4 style={styles.taskTitle}>{task.title}</h4>
                  {task.deadline && (
                    <span style={{ fontSize: '0.65rem', color: '#fbbf24', background: 'rgba(245, 158, 11, 0.1)', padding: '2px 4px', borderRadius: '4px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                      {task.deadline}
                    </span>
                  )}
                </div>

                {task.description && (
                  <p style={styles.taskDescription}>{task.description}</p>
                )}

                <div style={styles.taskActions}>
                  {STATUS_ORDER.map((target) => (
                    <button
                      key={target}
                      type="button"
                      disabled={target === status}
                      onClick={() => onStatusChange(task.id, target)}
                      style={{
                        ...styles.actionButton,
                        ...(target === status ? styles.actionButtonActive : {}),
                      }}
                    >
                      {COLUMN_TITLE[target]}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

/* “CSS” as JS style objects, local to this component only */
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
    fontSize: '1.3rem',
    fontWeight: 600,
  },
  board: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '1rem',
  },
  column: {
    background: 'rgba(15,23,42,0.96)',
    borderRadius: 16,
    border: '1px solid rgba(148,163,184,0.45)',
    padding: '0.9rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    minHeight: 180,
  },
  columnHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '0.25rem',
  },
  columnTitle: {
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#9ca3af',
    margin: 0,
  },
  columnCount: {
    fontSize: '0.8rem',
    color: '#6b7280',
  },
  emptyColumn: {
    fontSize: '0.85rem',
    color: '#6b7280',
    fontStyle: 'italic',
    margin: 0,
  },
  taskCard: {
    borderRadius: 12,
    background:
      'radial-gradient(circle at top, rgba(59,130,246,0.2), transparent 55%), rgba(15,23,42,0.98)',
    border: '1px solid rgba(148,163,184,0.55)',
    padding: '0.75rem 0.8rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
    fontSize: '0.9rem',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
  },
  taskTitle: {
    margin: 0,
    fontWeight: 500,
  },
  taskDescription: {
    margin: 0,
    fontSize: '0.85rem',
    color: '#9ca3af',
  },
  taskActions: {
    marginTop: '0.4rem',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.4rem',
  },
  actionButton: {
    borderRadius: 999,
    border: '1px solid rgba(148,163,184,0.7)',
    background: 'rgba(15,23,42,0.95)',
    color: '#e5e7eb',
    fontSize: '0.75rem',
    padding: '0.25rem 0.6rem',
    cursor: 'pointer',
    transition: 'background 0.15s ease, transform 0.15s ease, border-color 0.15s ease',
  },
  actionButtonActive: {
    background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
    borderColor: 'rgba(37,99,235,0.95)',
    cursor: 'default',
  },
};
