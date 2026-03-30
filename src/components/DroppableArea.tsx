import { useDroppable } from '@dnd-kit/react';
interface DroppableAreaProps {
	id: string;
	children: React.ReactNode;
}

export const DroppableArea = ({ id, children }: DroppableAreaProps) => {
	const { ref } = useDroppable({
		id,
	});

	return (
		<ul ref={ref} className='p-2 min-h-75'>
			{children}
		</ul>
	);
};
