import { Trash } from "lucide-react";


type Priority = 'urgent' | 'medium' | 'low';

type Todo = {
  id: number
  title: string
  priority: Priority;
  scheduledDate?: string;
}

type Props = {
    todo: Todo;
    onDelete: () => void;
    isSelected: boolean;
    onToggleSelectTodo: (id:number) => void;
    onShowDetails: (todo: Todo) => void;
}

const ItemTodo = ({ todo, onDelete, isSelected , onToggleSelectTodo, onShowDetails}: Props) => {
    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-EN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
    };

    return (
        <div className="p-3 hover:bg-base-200 transition cursor-pointer rounded" onClick={() => onShowDetails(todo)}>
            <div className="flex justify-between items-center">
                <div className="flex justify-center items-center gap-2" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" 
                    className="checkbox checkbox-info checkbox-sm" 
                    checked={isSelected}
                    onChange={() => onToggleSelectTodo(todo.id)} />

                    <div className="flex-1">
                        <span>
                            {todo.title}
                        </span>
                        {todo.scheduledDate && (
                            <div className="text-xs text-gray-500 mt-1">
                                📅 {formatDate(todo.scheduledDate)}
                            </div>
                        )}
                    </div>
                    <span className={`badge badge-sm badge-soft
                        ${todo.priority === 'urgent' ? 'badge-error' : 
                        todo.priority === 'medium' ? 'badge-warning' : 
                        'badge-success'}` }>
                        {todo.priority.toUpperCase()}
                    </span>

                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete();
                    }} 
                    className="btn btn-error btn-sm btn-soft">
                    <Trash className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}

export default ItemTodo
