import { Trash } from "lucide-react";


type Priority = 'urgent' | 'medium' | 'low';

type Todo = {
  id: number
  title: string
  priority: Priority;
}

type Props = {
    todo: Todo;
    onDelete: () => void;
    isSelected: boolean;
    onToggleSelectTodo: (id:number) => void;
}

const ItemTodo = ({ todo, onDelete, isSelected , onToggleSelectTodo}: Props) => {
    return (
        <div className="p-3">
            <div className="flex justify-between items-center">
                <div className="flex justify-center items-center gap-2">
                    <input type="checkbox" 
                    className="checkbox checkbox-info checkbox-sm" 
                    checked={isSelected}
                    onChange={() => onToggleSelectTodo(todo.id)} />

                    <span className="flex-1">
                        {todo.title}
                    </span>
                    <span className={`badge badge-sm badge-soft
                        ${todo.priority === 'urgent' ? 'badge-error' : 
                        todo.priority === 'medium' ? 'badge-warning' : 
                        'badge-success'}` }>
                        {todo.priority.toUpperCase()}
                    </span>

                </div>
                <button
                    onClick={onDelete} 
                    className="btn btn-error btn-sm btn-soft">
                    <Trash className="h-4 w-4" />
                </button>
            </div>
        </div>
    )
}

export default ItemTodo
