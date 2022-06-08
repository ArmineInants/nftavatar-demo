
describe('cdn-error-handler', () => {
  let OnSourceLoadingErrorHandler: any, handler: any, _clsProps: string[]
  const Sentry = {debugger: Function}
  window.Sentry = Sentry
  window.onload = () => {}



  beforeAll(async () => {
    await require('../../public/_cdn-error-handler').OnSourceLoadingErrorHandler
    OnSourceLoadingErrorHandler = (window as any).getOnSourceLoadingErrorHandler()
    _clsProps = Object.getOwnPropertyNames(OnSourceLoadingErrorHandler.prototype).filter(e => e.includes('_'))
    Object.defineProperty(window, 'localStorage', { value: {getItem: Function, setItem: Function} });
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  afterAll(() => {
    jest.restoreAllMocks()
  })

  it('Check parameter @isFinalAttempt', () => {
    jest.spyOn(window.localStorage, 'getItem').mockImplementation(() => '2')
    handler = new OnSourceLoadingErrorHandler(window.Sentry)
    expect(handler._isFinalAttempt).toBe(false)

    jest.spyOn(window.localStorage, 'getItem').mockImplementation(() => '3')
    handler = new OnSourceLoadingErrorHandler(window.Sentry)
    expect(handler._isFinalAttempt).toBe(true)
  })

  it('Check parameter @_isInitialAttempt', () => {
    jest.spyOn(window.localStorage, 'getItem').mockImplementation(() => '0')
    handler = new OnSourceLoadingErrorHandler(window.Sentry)
    expect(handler._isInitialAttempt).toBe(true)

    jest.spyOn(window.localStorage, 'getItem').mockImplementation(() => '1')
    handler = new OnSourceLoadingErrorHandler(window.Sentry)
    expect(handler._isInitialAttempt).toBe(false)
  })

  it.skip('method tryToReload should be a singleton', () => {
  })

  it('method tryToReload should reload page if attempt is not final', () => {
    handler = new OnSourceLoadingErrorHandler(Sentry)
    _clsProps.forEach(p => handler[p] = jest.fn())
    handler._isFinalAttempt = false
    const path = 'tpath'
    handler.tryToReload(path)

    expect(handler._sendFailedSentryLog).toHaveBeenCalledWith(path)
    expect(handler._increaseAttempts).toHaveBeenCalledTimes(1)
    expect(handler._reloadPage).toHaveBeenCalledTimes(1)
    expect(handler._resetAttempts).toHaveBeenCalledTimes(0)
    expect(handler._setPreloaderScreenToFailMode).toHaveBeenCalledTimes(0)
  })

  it('method tryToReload should not reload page if attempt is final', () => {
    handler = new OnSourceLoadingErrorHandler(Sentry)
    _clsProps.forEach(p => handler[p] = jest.fn())
    handler._isFinalAttempt = true
    const path = 'tpath'
    handler.tryToReload(path)

    expect(handler._sendFailedSentryLog).toHaveBeenCalledWith(path)
    expect(handler._increaseAttempts).toHaveBeenCalledTimes(0)
    expect(handler._reloadPage).toHaveBeenCalledTimes(0)
    expect(handler._resetAttempts).toHaveBeenCalledTimes(1)
    expect(handler._setPreloaderScreenToFailMode).toHaveBeenCalledTimes(1)
  })

  it('method loadSuccessfully should not do anything if attempt is initial', () => {
    handler = new OnSourceLoadingErrorHandler(Sentry)
    _clsProps.forEach(p => handler[p] = jest.fn())
    handler._isInitialAttempt = true
    handler.loadSuccessfully()

    expect(handler._sendSuccessSentryLog).toHaveBeenCalledTimes(0)
    expect(handler._resetAttempts).toHaveBeenCalledTimes(0)
  })

  it('method loadSuccessfully should write correct log if attempt is successful after wrong scenario is happened', () => {
    handler = new OnSourceLoadingErrorHandler(Sentry)
    _clsProps.forEach(p => handler[p] = jest.fn())
    handler._isInitialAttempt = false
    handler.loadSuccessfully()

    expect(handler._sendSuccessSentryLog).toHaveBeenCalledTimes(1)
    expect(handler._resetAttempts).toHaveBeenCalledTimes(1)
  })
})


export {}