import React from 'react';
import ReactDOM from 'react-dom';
import 'index.scss';
import App from 'App';
import { controller } from 'controllers/RootController';

(async () => {
	await controller.warmup();
	controller.router.initPageListeners();
})();

ReactDOM.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
	document.getElementById('root')
);
