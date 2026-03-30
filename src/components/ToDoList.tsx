import { DragDropProvider } from '@dnd-kit/react';
import { DraggableItem } from './DraggableItem';
import { DroppableArea } from './DroppableArea';

interface TodoListProps {
	tasks: Todo[];
	setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const ToDoList = ({ tasks, setTodos }: TodoListProps) => {
	return (
		<DragDropProvider
			onDragEnd={event => {
				if (event.canceled) return;

				const taskId = event.operation.source?.id;
				const newStatus = event.operation.target?.id as Todo['status'];

				if (!taskId || !newStatus) return;

				if (newStatus === 'delete') {
					setTodos(prev => prev.filter(todo => todo.id !== taskId));
					return;
				}

				setTodos(prev => prev.map(todo => (todo.id === taskId ? { ...todo, status: newStatus } : todo)));
			}}
		>
			<div className='taskList'>
				<div>
					<h2>To Do</h2>

					<DroppableArea id='to-do'>
						{tasks
							.filter(task => task.status === 'to-do')
							.map(task => (
								<DraggableItem key={task.id} task={task} id={task.id} />
							))}
					</DroppableArea>
				</div>
				<div>
					<h2>In Progress</h2>

					<DroppableArea id='in-progress'>
						{tasks
							.filter(task => task.status === 'in-progress')
							.map(task => (
								<DraggableItem key={task.id} task={task} id={task.id} />
							))}
					</DroppableArea>
				</div>
				<div>
					<h2>Done</h2>

					<DroppableArea id='done'>
						{tasks
							.filter(task => task.status === 'done')
							.map(task => (
								<DraggableItem key={task.id} task={task} id={task.id} />
							))}
					</DroppableArea>
				</div>
			</div>

			<DroppableArea id='delete'>
				<section className='mt-10 bg-blue-200 p-4 rounded-lg flex items-center justify-center gap-6 text-3xl'>
					<h2 className='text-blue-600'>Delete Task</h2>
					<span>🗑</span>
				</section>
			</DroppableArea>
		</DragDropProvider>
	);
};

export default ToDoList;
