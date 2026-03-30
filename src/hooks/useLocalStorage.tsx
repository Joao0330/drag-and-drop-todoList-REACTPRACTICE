import { useEffect, useState } from 'react';

export default function useLocalStorage<T>(keyName: string, initialValue: T) {
	const [todo, setTodo] = useState<T>(() => {
		try {
			const storedValue = localStorage.getItem(keyName);
			return storedValue ? JSON.parse(storedValue) : initialValue;
		} catch (error) {
			console.log(error);
			return initialValue;
		}
	});

	useEffect(() => {
		try {
			localStorage.setItem(keyName, JSON.stringify(todo));
		} catch (error) {
			console.error(error);
		}
	}, [keyName, todo]);

	return [todo, setTodo] as const;
}
