/**
 * Filtros para la lista de tareas: Todas / Completadas / Pendientes
 * @param {Object} props
 * @param {string} props.activeFilter - Filtro activo ('all' | 'completed' | 'pending')
 * @param {Function} props.onFilterChange - Callback al cambiar filtro
 * @param {number} props.total - Total de tareas
 * @param {number} props.completed - Tareas completadas
 * @param {number} props.pending - Tareas pendientes
 */
const TaskFilters = ({ activeFilter, onFilterChange, total, completed, pending }) => {
  const filters = [
    { id: 'all', label: 'Todas', count: total },
    { id: 'completed', label: 'Completadas', count: completed },
    { id: 'pending', label: 'Pendientes', count: pending },
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {filters.map((filter) => (
        <button
          key={filter.id}
          type="button"
          onClick={() => onFilterChange(filter.id)}
          className={`
            px-4 py-2 rounded-xl font-medium text-sm transition-all
            ${activeFilter === filter.id
              ? 'bg-blue-600 text-white shadow-md'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }
          `}
        >
          {filter.label}
          <span className={`ml-1.5 ${activeFilter === filter.id ? 'opacity-90' : 'opacity-70'}`}>
            ({filter.count})
          </span>
        </button>
      ))}
    </div>
  );
};

export default TaskFilters;
