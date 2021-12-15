import React from 'react';
import ReactDOM from 'react-dom';
import 'index.scss';
import App from 'App';
import { controller } from 'controllers/RootController';
import * as Sentry from '@sentry/react';
import { Integrations } from '@sentry/tracing';
import { isProd } from 'utils/url';

(async () => {
	await controller.warmup();
	controller.router.initPageListeners();
})();

if (process.env.REACT_APP_SENTRY_DSN) {
	Sentry.init({
		environment: isProd() ? 'production' : 'development',
		dsn: process.env.REACT_APP_SENTRY_DSN,
		integrations: [new Integrations.BrowserTracing()],
		tracesSampleRate: 0,
	});
}

ReactDOM.render(
	<React.StrictMode>
		<App />
	</React.StrictMode>,
	document.getElementById('root')
);
