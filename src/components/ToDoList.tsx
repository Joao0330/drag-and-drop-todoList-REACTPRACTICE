interface TodoListProps {
	tasks: Todo[];
}

const ToDoList = ({ tasks }: TodoListProps) => {
	console.log(tasks);

	/* const handleChangeTaskStatus = () => {} */

	return (
		<div className='taskList'>
			<div>
				<h2>To Do</h2>

				<ul>
					{tasks
						.filter(task => task.status === 'to-do')
						.map(task => (
							<li key={task.id}>{task.text}</li>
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
	);
};

export default ToDoList;
