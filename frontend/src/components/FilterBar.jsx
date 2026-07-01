import { FiFilter } from 'react-icons/fi';

const FilterBar = ({ filters, onChange }) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl shadow-slate-950/40 backdrop-blur">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
        <FiFilter />
        <span>Filter & Sort</span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-500">Status</label>
          <select
            value={filters.status}
            onChange={(event) => onChange((prev) => ({ ...prev, status: event.target.value }))}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-500">Sort By</label>
          <select
            value={filters.sortBy}
            onChange={(event) => onChange((prev) => ({ ...prev, sortBy: event.target.value }))}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white outline-none"
          >
            <option value="createdAt">Created At</option>
            <option value="dueDate">Due Date</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-slate-500">Order</label>
          <select
            value={filters.order}
            onChange={(event) => onChange((prev) => ({ ...prev, order: event.target.value }))}
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-white outline-none"
          >
            <option value="desc">Descending</option>
            <option value="asc">Ascending</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
