import { useState, useEffect } from 'react';

/**
 * Formulario para crear o editar una tarea
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback al enviar (crear/editar)
 * @param {Object|null} props.taskToEdit - Tarea a editar (null si es creación)
 * @param {Function} props.onCancel - Callback al cancelar edición
 */
const TaskForm = ({ onSubmit, taskToEdit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const isEditing = !!taskToEdit;

  // Si estamos editando, precargar los datos
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    if (isEditing) {
      onSubmit({
        ...taskToEdit,
        title: trimmedTitle,
        description: description.trim() || undefined,
      });
      onCancel?.();
    } else {
      onSubmit({
        title: trimmedTitle,
        description: description.trim() || undefined,
      });
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg p-6 mb-6 animate-slide-in"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {isEditing ? 'Editar tarea' : 'Nueva tarea'}
      </h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Título *
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Escribe el título de la tarea..."
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            autoFocus={isEditing}
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Descripción (opcional)
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Añade una descripción..."
            rows={3}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
          type="submit"
          className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 active:scale-[0.98] transition-all shadow-sm"
        >
          {isEditing ? 'Guardar cambios' : 'Agregar tarea'}
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="py-2.5 px-4 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 active:scale-[0.98] transition-all"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
