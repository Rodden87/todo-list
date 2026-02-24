import { useState } from 'react';
import { formatDate } from '../utils/helpers';

/**
 * Componente que representa una tarea individual
 * @param {Object} props
 * @param {Object} props.task - Objeto tarea { id, title, description, completed, createdAt }
 * @param {Function} props.onToggle - Callback al marcar completada/pendiente
 * @param {Function} props.onEdit - Callback al editar
 * @param {Function} props.onDelete - Callback al eliminar
 */
const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    setIsRemoving(true);
    // Esperar a que termine la animación antes de eliminar
    setTimeout(() => {
      onDelete(task.id);
    }, 250);
  };

  const handleCancelDelete = () => {
    setShowConfirm(false);
  };

  return (
    <div
      className={`
        bg-white rounded-2xl shadow-lg p-5
        flex flex-col sm:flex-row sm:items-center gap-4
        border border-gray-100
        hover:shadow-xl transition-shadow duration-200
        ${isRemoving ? 'animate-slide-out pointer-events-none' : 'animate-slide-in'}
        ${task.completed ? 'opacity-80' : ''}
      `}
    >
      {/* Checkbox y contenido */}
      <div className="flex-1 flex items-start gap-3 min-w-0">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className={`
            flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center
            transition-all active:scale-95
            ${task.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 hover:border-green-400'
            }
          `}
          aria-label={task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
        >
          {task.completed && (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`
              font-medium text-gray-800
              ${task.completed ? 'line-through text-gray-500' : ''}
            `}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-sm text-gray-500 mt-1 ${task.completed ? 'line-through' : ''}`}>
              {task.description}
            </p>
          )}
          <p className="text-xs text-gray-400 mt-2">
            Creada: {formatDate(task.createdAt)}
          </p>
        </div>
      </div>

      {/* Acciones */}
      <div className="flex gap-2 flex-shrink-0">
        {!showConfirm ? (
          <>
            <button
              type="button"
              onClick={() => onEdit(task)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
              aria-label="Editar tarea"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleDeleteClick}
              className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
              aria-label="Eliminar tarea"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4m1 4h.01M17 4h.01" />
              </svg>
            </button>
          </>
        ) : (
          <div className="flex gap-2 items-center animate-fade-in">
            <span className="text-sm text-gray-600">¿Eliminar?</span>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="py-1.5 px-3 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Sí
            </button>
            <button
              type="button"
              onClick={handleCancelDelete}
              className="py-1.5 px-3 text-sm bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              No
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
