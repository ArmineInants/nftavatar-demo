import { setupWorker } from 'msw';
import { handlers } from './handlers';

const worker = setupWorker(...handlers);

export async function initMocks(): Promise<void> {
	await worker.start({
		onUnhandledRequest: 'warn',
		quiet: true,
	});
}
