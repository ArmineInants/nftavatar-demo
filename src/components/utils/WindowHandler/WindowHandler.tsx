import { EWindowEvent } from 'enum/windowEvents';
import React, { useEffect } from 'react';

interface WindowHandlerProps {
	event: EWindowEvent;
	callback: (e: any) => void;
}

export const WindowHandler: React.FC<WindowHandlerProps> = ({ event, callback }) => {
	useEffect(() => {
		const handler = callback;

		window.addEventListener(event, handler);

		return () => {
			window.removeEventListener(event, handler);
		};
	}, [event, callback]);

	return null;
};
