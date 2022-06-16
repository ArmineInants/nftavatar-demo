
describe('sentry.debug-enhancer', () => {
  (global as any).Sentry = {debugger: 1, init: () => {}, setUser: () => {}}

  beforeAll(async () => {
    await require('../../public/sentry.debug-enhancer')
  })

  it.skip('Should add new parameter debugger to Sentry', () => {
  })

  it.skip('Should call Sentry.init() with correct params', () => {
  })

  it.skip('Should create correct new Event object', () => {
  })
})


export {}