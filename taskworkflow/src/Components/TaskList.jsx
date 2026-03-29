import React from 'react';
import { STATUSES } from '../data/contracts';

const STATUS_LABEL = {
  [STATUSES.BACKLOG]: 'Backlog',
  [STATUSES.IN_PROGRESS]: 'In progress',
  [STATUSES.REVIEW]: 'In review',
  [STATUSES.DONE]: 'Done',
};

export function TaskList({ tasks, searchQuery, onStatusChange, userRole }) {
  const canChangeStatus = userRole === 'admin';

  const filteredTasks = tasks.filter(task => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return task.title.toLowerCase().includes(q) || (task.description && task.description.toLowerCase().includes(q));
  });

  if (!filteredTasks.length) {
    return (
      <section className="card">
        <h2>Task list</h2>
        <p className="empty-state">
          No tasks yet. Create your first task to get started.
        </p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Task list</h2>
      <ul className="task-list">
        {filteredTasks.map((task) => (
          <li key={task.id} className="task-row">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3>{task.title}</h3>
                {task.deadline && (
                  <span style={{ fontSize: '0.7rem', color: '#fbbf24', background: 'rgba(245, 158, 11, 0.1)', padding: '2px 6px', borderRadius: '4px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                    Due: {task.deadline}
                  </span>
                )}
              </div>
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
            </div>
            <div className="task-meta">
              <select
                value={task.status}
                onChange={(e) =>
                  canChangeStatus && onStatusChange(task.id, e.target.value)
                }
                disabled={!canChangeStatus}
              >
                {Object.values(STATUSES).map((st) => (
                  <option key={st} value={st}>
                    {STATUS_LABEL[st]}
                  </option>
                ))}
              </select>
              {!canChangeStatus && (
                <p className="status-note">View only</p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
