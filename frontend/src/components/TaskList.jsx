import { FiCheckCircle, FiClock, FiLoader, FiTrash2, FiEdit2 } from 'react-icons/fi';

const statusStyles = {
  Pending: 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/20',
  'In Progress': 'bg-cyan-500/10 text-cyan-300 ring-1 ring-cyan-500/20',
  Completed: 'bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/20',
};

const TaskList = ({ tasks, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="flex min-h-[260px] items-center justify-center rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/40 backdrop-blur">
        <div className="flex items-center gap-3 text-slate-300">
          <FiLoader className="animate-spin" />
          <span>Loading tasks...</span>
        </div>
      </div>
    );
  }

  if (!tasks.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/60 p-8 text-center text-slate-400 shadow-xl shadow-slate-950/40 backdrop-blur">
        <p className="text-lg font-medium text-slate-200">No tasks yet</p>
        <p className="mt-2 text-sm">Create your first task to begin tracking progress.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <article key={task._id} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5 shadow-xl shadow-slate-950/40 backdrop-blur">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-white">{task.title}</h3>
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles[task.status] || statusStyles.Pending}`}>
                  {task.status}
                </span>
              </div>
              {task.description ? <p className="mt-3 text-sm text-slate-400">{task.description}</p> : null}
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-400">
                {task.dueDate ? (
                  <span className="flex items-center gap-2">
                    <FiClock />
                    Due {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                ) : null}
                <span className="flex items-center gap-2">
                  <FiCheckCircle />
                  Updated {new Date(task.updatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => onEdit(task)} className="rounded-2xl border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800 hover:text-cyan-400">
                <FiEdit2 />
              </button>
              <button onClick={() => onDelete(task._id)} className="rounded-2xl border border-slate-700 p-2 text-slate-300 transition hover:bg-slate-800 hover:text-rose-400">
                <FiTrash2 />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TaskList;
