import React from 'react';
import ReactDOM from 'react-dom';
import 'index.scss';
import App from 'App';
import { controller } from 'controllers/RootController';
import { USE_MOCKS } from 'constants/constants';

(async () => {
	if (USE_MOCKS) {
		const { initMocks } = await import('./mocks/browser');
		await initMocks();
	}
	await controller.warmup();
	controller.router.initPageListeners();
})();

ReactDOM.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
	document.getElementById('root')
);
