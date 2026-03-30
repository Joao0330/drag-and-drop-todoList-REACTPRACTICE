import { useState } from 'react';
import ToDoList from './components/ToDoList';
import useLocalStorage from './hooks/useLocalStorage';

function App() {
	const [newTodo, setNewTodo] = useState('');
	const [todos, setTodos] = useLocalStorage<Todo[]>('todolist', []);

	const handleAddNewTodo = (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		if (newTodo === '') return;

		setTodos([...todos, { id: Date.now(), text: newTodo, status: 'to-do' }]);
		setNewTodo('');
	};

	return (
		<div className='min-h-svh flex flex-col items-center py-20 bg-blue-100'>
			<h1 className='mb-10 text-4xl font-medium tracking-wider text-blue-900'>Drag and drop todo list</h1>

			<section>
				<form onSubmit={handleAddNewTodo} className='flex items-center gap-5 mb-15'>
					<input type='text' placeholder='Add a new task' value={newTodo} onChange={e => setNewTodo(e.target.value)} className='border rounded-lg outline-0 p-2' />
					<button type='submit' className='py-2 px-8 rounded-4xl cursor-pointer bg-blue-400 transition-colors duration-300 hover:bg-blue-500 text-white font-medium'>
						Add Task
					</button>
				</form>

				<ToDoList tasks={todos} setTodos={setTodos} />
			</section>
		</div>
	);
}

export default App;
