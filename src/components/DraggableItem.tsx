import { useDraggable } from '@dnd-kit/react';

interface DraggableItemProps {
	task: Todo;
	id: string;
}

export const DraggableItem = ({ task, id }: DraggableItemProps) => {
	const { ref } = useDraggable({
		id: id,
	});

	return (
		<li key={task.id} ref={ref}>
			{task.text}
		</li>
	);
};
