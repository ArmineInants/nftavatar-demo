/**
 This script extends the capabilities of the Sentry debugger with new properties:
  1 - sets a new @debugger parameter through which messages can be generated and sent to the server.
  2 - adds a global UserId tag that is used as a client identifier and stored in the local browser store.

 To apply the script just add these two script tags to index.html file:
 <script src='https://browser.sentry-cdn.com/6.19.7/bundle.min.js' crossorigin="anonymous" data-lazy="no"></script>


 Example of usage:
 const event = Sentry.debugger.newEvent(Sentry.debugger.events.SOURCE_LOADING_ERROR_EVENT, {someContext: 'someValue'})
 // you can add additional context through the method #addContext
 event.addContext({someAddContext: 'someValue'})
 event.send()

 For more details see readme.md instructions: "Sentry Debugger Events".
*/

const SENTRY_DSN = "https://32b1ff1fb83143e4b0f9af12dd05dd77@sentry.system.infra.click/96"


const host = window.location.host
const env_match = [
  ['production', /thenovatar.com/],
  ['staging', /staging.nftbaby.dev/],
  ['development', /[aA]?.nftbaby.dev/],
  ['local', /[aA]*/]
]

const SENTRY_ENV = env_match.find(e => e[1].test(host))[0]
const LS_CLIENT_ID_KEY = 'CID'

/* Add new event types here. They will be used in a sentry events tag field. */
const REGISTER_EVENT_TYPES = {
  SOURCE_LOADING_ERROR_EVENT: 'SOURCE_LOADING_ERROR_EVENT'
}

class SentryDebuggerError extends Error {
}

class Event {
  /**
   * @param Sentry {Object} Sentry instance
   * @param type {REGISTER_EVENT_TYPES}
   * @param message {string} Sentry event message
   * @param context {object} some additional supporting information
   */
  constructor(Sentry, type, message, context) {
    if (typeof Sentry !== 'object')
      throw new SentryDebuggerError('Wrong arguments: param Sentry must be an instance of Sentry')

    if (!type || !Object.values(REGISTER_EVENT_TYPES).includes(type))
      throw new SentryDebuggerError('Wrong arguments: param @type must be one of REGISTER_EVENT_TYPES')

    if (!message || typeof message !== 'string')
      throw new SentryDebuggerError('Wrong arguments: param @message must be specified and has a string type')

    this.Sentry = Sentry
    this.message = message
    this.scope = new Sentry.Scope()
    this.scope.setTag("type", type)
    !!context && this.addContext(context)
  }

  /**
   * Add additional context
   * @param context {object}
   */
  addContext(context) {
    this.scope.setContext('context', context)
  }

  /* Send event to the Sentry server
  * https://sentry.system.infra.click/organizations/allme/issues/?environment=dev&project=96&query=is%3Aunresolved*/
  send() {
    this.Sentry.captureMessage(this.message, this.scope)
  }
}

/* Private Helpers. */
function _randomHash(length = 5) {
  let result = '';
  const characters = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() *
      charactersLength));
  }
  return result;
}

function _setCID() {
  const cid = _randomHash()
  window.localStorage.setItem(LS_CLIENT_ID_KEY, cid)
  return cid
}

function _getCID() {
  return window.localStorage.getItem(LS_CLIENT_ID_KEY) || _setCID()
}


(function () {
  /* Setup Sentry params */
  if (window.Sentry) {
    window.Sentry.debugger = {
      newEvent: (type, message, context) => new Event(window.Sentry, type, message, context),
      eventTypes: REGISTER_EVENT_TYPES,
      clientID: _getCID()
    }

    window.Sentry.init({
      dsn: SENTRY_DSN,
      environment: SENTRY_ENV,
      integrations: [new window.Sentry.Integrations.BrowserTracing()]
    });

    window.Sentry.setUser({id: _getCID()})

    console.info(`%c *** INFO: *** 
    Sentry debugger initialized. (clientID: ${_getCID()})
    Supports custom events: `,
        'background: #222; color: #bada55')

    Object.values(REGISTER_EVENT_TYPES).forEach(e => console.info(`%c - ${e}`,
        'background: #222; color: #bada55'))

  } else {
    console.warn(
      `**** SENTRY DEBUGGER ENHANCER WARN! ******`,
      `Sentry has not enhanced with debugger. Sentry is not initialized in global window scope.`
    )
  }
})()
