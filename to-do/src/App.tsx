/* eslint-disable prefer-const */
import './App.css'
import { useEffect, useState } from 'react'
import ItemTodo from './ItemTodo';
import Popup from './pop_up';
import { Construction } from 'lucide-react';

type Priority = 'urgent' | 'medium' | 'low';

type Todo = {
  id: number
  title: string
  priority: Priority;
  scheduledDate?: string;
}
function App() {

  const [input, setInput] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [filter, setFilter] = useState<Priority | 'all'>('all');
  const [scheduledDate, setScheduledDate] = useState<string>("");
  const [selectedTodoForDetails, setSelectedTodoForDetails] = useState<Todo | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const savedTodos = localStorage.getItem('todos'); 
  const initialTodos: Todo[] = savedTodos ? JSON.parse(savedTodos) : [];
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [selectTodos, setSelectTodos] = useState<Set<number>>(new Set());

  // Obtenir la date d'aujourd'hui au format YYYY-MM-DD
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };


  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  function addTodo() {
    if (input.trim() === '') {
      return;
    }
    const newTodo: Todo = {
      id: Date.now(),
      title: input,
      priority: priority,
      scheduledDate: scheduledDate,
    };
    const newtodos = [...todos, newTodo];
    setTodos(newtodos);
    setInput('');
    setPriority('medium');
    setScheduledDate('');
    console.log('Todos:', newtodos);
  }


  let filteredTodos: Todo[] = [];
  if (filter === 'all') {
    filteredTodos = todos;
  } else {
    filteredTodos = todos.filter((todo) => todo.priority === filter);
  }

  const urgentCount = todos.filter(todo => todo.priority === 'urgent').length;
  const mediumCount = todos.filter(todo => todo.priority === 'medium').length;
  const lowCount = todos.filter(todo => todo.priority === 'low').length;
  const totalCount = todos.length;

  function deleteTodo(id: number) {
    const newTodos = todos.filter(todo => todo.id !== id);
    setTodos(newTodos);
  }

  function ToggleTodo(id:number){
    const newSelectedTodos = new Set(selectTodos);
    if (newSelectedTodos.has(id)){
      newSelectedTodos.delete(id);
    } else {
      newSelectedTodos.add(id);
    }
    setSelectTodos(newSelectedTodos);
  }

  function toggleSelectAll(){
    // If everything is already selected, clear selection. Otherwise select all todos.
    if (selectTodos.size === todos.length){
      setSelectTodos(new Set());
    } else {
      const allIds = new Set(todos.map(t => t.id));
      setSelectTodos(allIds);
    }
  }

  function finishSelected(){
    const newTodos = todos.filter(todo => !selectTodos.has(todo.id));
    setTodos(newTodos);
    setSelectTodos(new Set());
  }

  function handleShowDetails(todo: Todo) {
    setSelectedTodoForDetails(todo);
    setIsPopupOpen(true);
  }

  function handleClosePopup() {
    setIsPopupOpen(false);
    setSelectedTodoForDetails(null);
  }


  return (
    <>
      <div className='flex justify-center'>
        <div className='w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl'>
          <div className='flex gap-4'>
            
            <input type="text" placeholder="Type here" 
            className="input input-bordered w-full max-w-xs" value={input} 
            onChange={(e) => setInput(e.target.value)}/>
            
            <select className='select w-full' value={priority} 
            onChange={(e) => setPriority(e.target.value as Priority)}>
              <option value="urgent">Urgent</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <input type="date" 
            className="input input-bordered w-full max-w-xs" 
            value={scheduledDate}
            min={getMinDate()}
            onChange={(e) => setScheduledDate(e.target.value)}/>
            
            <button className='btn btn-primary w-1/10 h-10' onClick={addTodo}>
              Add
            </button>
          </div>
          <div className='flex-1 space-y-2 h-fit'>
               <div className='flex justify-between items-center'>
                  <div className='flex flex-wrap gap-4'>
                <button className={`btn btn-soft ${filter === 'all' ? 'btn-primary' : ''}`} 
                onClick={() =>setFilter("all")}>All ({totalCount})</button>
                
                <button className={`btn btn-soft ${filter === 'urgent' ? 'btn-primary' : ''}`} 
                onClick={() =>setFilter("urgent")}>Urgent ({urgentCount})</button>
                
                <button className={`btn btn-soft ${filter === 'medium' ? 'btn-primary' : ''}`} 
                onClick={() =>setFilter("medium")}>Medium ({mediumCount})</button>
                
                <button className={`btn btn-soft ${filter === 'low' ? 'btn-primary' : ''}`} 
                onClick={() =>setFilter("low")}>Low ({lowCount})</button>
               </div>
                <div className='flex gap-2'>
                  <button className='btn' onClick={toggleSelectAll} disabled={todos.length === 0}>
                    {selectTodos.size === todos.length ? 'Deselect all' : 'Select all'}
                  </button>
                  <button className='btn btn-primary'
                    disabled={selectTodos.size === 0}
                    onClick={finishSelected}>
                    Finish the selection ({selectTodos.size})
                  </button>
                </div>
               </div>

               {filteredTodos.length === 0 ? (
                <div 
                className='text-primary flex 
                flex-col justify-center items-center'>
                  <Construction strokeWidth={1} className='w-40 h-40 ' />
                  <p className='text-sm text-white bold'>No todos available.</p>
                </div>
              ) : (
                <div className='divide-y divide-primary/20'>
                  { filteredTodos.map((todo) => (
                    <ItemTodo key={
                      todo.id} todo={todo} 
                      isSelected={selectTodos.has(todo.id)}
                      onToggleSelectTodo={ToggleTodo}
                      onDelete={() => deleteTodo(todo.id)}
                      onShowDetails={handleShowDetails} />
                  ))}
                </div>
               )}
          </div>
        </div>
      </div>
      <Popup 
        todo={selectedTodoForDetails}
        isOpen={isPopupOpen}
        onClose={handleClosePopup}
      />
    </>
  )
}
  

export default App
