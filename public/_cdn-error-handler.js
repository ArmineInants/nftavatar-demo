/**
 * This script controls automated page reloading in case when main.js source has not been loaded correctly.
 * см. issue https://jira.allmeinfra.xyz/browse/NOVATAR-627
 *
 * This implementation uses Sentry event type: `SOURCE_LOADING_ERROR_EVENT` for debug
 *
 * This implementation uses localStorage to keep reloading counter to stop trying to reload after 3 broken attempts.
 * Use method `_setPreloaderScreenToFailMode` to transform html view after 3 failed attempts happens.
 **/
const ATTEMPT_TO_FAIL = 3;
const TIME_TO_RELOAD_MS = 3000;
const LS_RELOAD_ATTEMPTS_KEY = 'RELOAD_AT_COUNTER';

class OnSourceLoadingErrorHandler {
	constructor(Sentry) {
		this._isFinalAttempt = this._getAttemptCounter() >= ATTEMPT_TO_FAIL;
		this._isInitialAttempt = this._getAttemptCounter() === 0;

		// see public/_sentry.debug-enhancer.js
		if (!Sentry) return 0;
		this._debugger = Sentry.debugger;
	}

	/* @public @singleton */
	tryToReload = (() => {
		let hasRun = false;

		return (path) => {
			if (hasRun) return 0;
			hasRun = true;

			this._sendFailedSentryLog(path);

			switch (this._isFinalAttempt) {
				case true:
					this._resetAttempts();
					this._setPreloaderScreenToFailMode();
					break;

				case false:
					this._increaseAttempts();
					this._reloadPage();
					break;

				default:
					return 0;
			}
		};
	})();

	/* @public   @singleton */
	loadSuccessfully = (() => {
		let hasRun = false;

		return () => {
			if (hasRun) return 0;
			hasRun = true;

			if (this._isInitialAttempt) return 0;

			this._sendSuccessSentryLog();
			this._resetAttempts();
		};
	})();

	_setAttemptsLS() {
		window.localStorage.setItem(LS_RELOAD_ATTEMPTS_KEY, '0');
		return 0;
	}

	/* @protected. Read attempt counter from Local Storage */
	_getAttemptCounter() {
		return Number(localStorage.getItem(LS_RELOAD_ATTEMPTS_KEY) || this._setAttemptsLS());
	}

	/* @protected. Use this method wne you want to increase attempt counter and keep value in LS */
	_increaseAttempts() {
		const next = this._getAttemptCounter() + 1;
		localStorage.setItem(LS_RELOAD_ATTEMPTS_KEY, String(next));
		return next;
	}

	/* @protected. Use this method for clear reload attempts counter and keep value in in LS */
	_resetAttempts() {
		this._setAttemptsLS();
	}

	/* @protected. Use this method to send sentry log when you detect source loading error */
	_sendFailedSentryLog(path) {
		const message = this._isFinalAttempt ?
			'Source loading error. Final Error.' :
			'Source loading error.';


		const context = {
			attempt: this._getAttemptCounter(),
			path,
		};

		const event = this._debugger.newEvent(this._debugger.eventTypes.SOURCE_LOADING_ERROR_EVENT, message, context);
		event.send();
	}

	/* @protected. Use this method when you want to log what after some failed attempts you reach success attempt. */
	_sendSuccessSentryLog() {
		const message = `Source loading success after ${this._getAttemptCounter()} attempts.`;
		const event = this._debugger.newEvent(this._debugger.eventTypes.SOURCE_LOADING_ERROR_EVENT, message);
		event.send();
	}

	/* @private. Reload page after timeout */
	_reloadPage() {
		console.warn('Source loading error. Try to reload.');
		// setTimeout(() => window.location.reload(true), TIME_TO_RELOAD_MS);
	}

	_setPreloaderScreenToFailMode() {
		// You can modify the html body here in case when site can't loaded
	}
}

(function() {
	const handler = new OnSourceLoadingErrorHandler(window.Sentry);

	/**
	 * Handle successful loading.
	 * The problem with catching a successful script download is that the script comes with the status 200
	 * but with invalid content from CDN. Therefore, we need to process the script loader with a pause
	 * and check whether the script content error was fixed before that.
	 * @type {boolean}
	 */
	let catchError = false;
	const isSuccess = () => !catchError && handler.loadSuccessfully();
	const targetScript = Array.from(document.scripts).find(e => /main/.test(e.src));

	if (targetScript)
		targetScript.onload = () => setTimeout(isSuccess, 1000);

	// handler to catch an loading error
	window.onerror = (message, url) => {
		if (message.includes(`Unexpected token '<'`))
			catchError = true;
		handler.tryToReload(url);
	};

	console.info(`%c *** INFO: ***
   CDN Error handler started.`, 'background: #222; color: #bada55');

})();

// backdoor for tests
window.getOnSourceLoadingErrorHandler = () => {
	return OnSourceLoadingErrorHandler;
};
