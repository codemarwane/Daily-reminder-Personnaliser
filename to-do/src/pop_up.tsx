import { X } from 'lucide-react';

type Priority = 'urgent' | 'medium' | 'low';

type Todo = {
  id: number
  title: string
  priority: Priority;
  scheduledDate?: string;
}

type PopupProps = {
  todo: Todo | null;
  isOpen: boolean;
  onClose: () => void;
}

const Popup = ({ todo, isOpen, onClose }: PopupProps) => {
  if (!isOpen || !todo) return null;

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Non défini';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-EN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-error text-white';
      case 'medium':
        return 'bg-warning text-black';
      case 'low':
        return 'bg-success text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getPriorityLabel = (priority: Priority) => {
    switch (priority) {
      case 'urgent':
        return '⚠️ Urgent';
      case 'medium':
        return '📌 Moyen';
      case 'low':
        return '✓ Faible';
      default:
        return 'Inconnu';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-base-200 rounded-lg shadow-lg p-6 w-96 max-h-96 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header avec bouton fermer */}
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-2xl font-bold text-white break-all pr-2">
            {todo.title}
          </h2>
          <button 
            onClick={onClose}
            className="btn btn-ghost btn-sm btn-circle"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Contenu détails */}
        <div className="space-y-4">
          {/* Priorité */}
          <div>
            <p className="text-sm text-gray-400 mb-2">Priorité</p>
            <span className={`badge badge-lg ${getPriorityColor(todo.priority)}`}>
              {getPriorityLabel(todo.priority)}
            </span>
          </div>

          {/* Date planifiée */}
          <div>
            <p className="text-sm text-gray-400 mb-2">Date prévue</p>
            <div className="bg-base-300 rounded p-3">
              <p className="text-white">
                📅 {formatDate(todo.scheduledDate)}
              </p>
            </div>
          </div>

          {/* ID */}
          <div>
            <p className="text-sm text-gray-400 mb-2">ID de la tâche</p>
            <p className="text-gray-300 font-mono text-xs break-all">
              {todo.id}
            </p>
          </div>

          {/* Bouton fermer */}
          <div className="pt-4 border-t border-base-300">
            <button 
              onClick={onClose}
              className="btn btn-primary w-full"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Popup;
