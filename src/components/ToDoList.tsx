import { DraggableItem } from './DraggableItem';

interface TodoListProps {
	tasks: Todo[];
}

const ToDoList = ({ tasks }: TodoListProps) => {
	/* const handleChangeTaskStatus = () => {} */

	return (
		<>
			<div className='taskList'>
				<div>
					<h2>To Do</h2>

					<ul>
						{tasks
							.filter(task => task.status === 'to-do')
							.map(task => (
								<DraggableItem key={task.id} task={task} id={task.text} />
							))}
					</ul>
				</div>
				<div>
					<h2>In Progress</h2>

					<ul>
						{tasks
							.filter(task => task.status === 'in-progress')
							.map(task => (
								<li key={task.id}>{task.text}</li>
							))}
					</ul>
				</div>
				<div>
					<h2>Done</h2>

					<ul>
						{tasks
							.filter(task => task.status === 'done')
							.map(task => (
								<li key={task.id}>{task.text}</li>
							))}
					</ul>
				</div>
			</div>

			<section className='mt-10 bg-blue-200 p-4 rounded-lg flex items-center justify-center gap-6 text-3xl'>
				<h2 className='text-blue-600'>Delete Task</h2>
				<span>🗑</span>
			</section>
		</>
	);
};

export default ToDoList;
