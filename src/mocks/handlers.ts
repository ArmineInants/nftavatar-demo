/**
 * MSW request handlers for demo mode when the real backend is unavailable.
 * All response shapes match what ApiController and the app expect.
 * Uses MSW 1.x API (rest, ctx).
 */
import { rest } from 'msw';

// App settings (used by getAppSettings - different URL shape)
export const mockAppSettings = {
	infura: { projectId: 'demo-project-id' },
	coinbase: { link: 'https://www.coinbase.com/' },
	metamask: { link: 'https://metamask.io/' },
	network: { id: '137' },
	maintenance: { enabled: false },
	imageCdnUrl: '',
};

// Contract addresses (getContractInfo returns .result.info)
const mockContractInfo: Record<string, string> = {
	AvatarMarket: '0x0000000000000000000000000000000000000001',
	AvatarToken: '0x0000000000000000000000000000000000000002',
};

// Market / supply (getSupply from /api/v1/market). Code uses itemsSupply.marketState and market.publicSale.
const mockMarketResult = {
	marketState: {
		totalReserved: '100',
		totalSold: '500',
		totalClaimed: '50',
		publicSale: {
			price: '100000000000000000', // 0.1 ETH in wei
			growUpTime: '1700000000',
			priceOfGrowingUp: '50000000000000000',
		},
	},
};

// User self (getUserSelf - /user/v1/account/self)
const mockUserSelf = {
	state: {
		reserved: 0,
	},
	nickname: 'Demo User',
	walletAddress: '0x0000000000000000000000000000000000000000',
};

// Avatar info (getAvatarsInfo - /avatar/v1/info)
const mockAvatarInfo = [
	{
		id: 1,
		mintedAt: '1658595600000',
		grownAt: '0',
		json: {},
		ipfsJsonUrl: '',
		fileName: '/img',
	},
];

export const handlers = [
	// ----- Settings (root host) -----
	rest.get(/\/settings-service\/settings/, (_, res, ctx) => res(ctx.json(mockAppSettings))),

	// ----- API v1 (/api/v1) -----
	rest.get(/\/api\/v1\/contract_info/, (_, res, ctx) =>
		res(ctx.json({ result: { info: mockContractInfo } }))
	),
	rest.get(/\/api\/v1\/market/, (_, res, ctx) => res(ctx.json({ result: mockMarketResult }))),
	rest.get(/\/api\/v1\/costs/, (_, res, ctx) =>
		res(ctx.json({ result: { ethRate: 2000 } }))
	),

	// ----- User v1 (/user/v1) -----
	rest.get(/\/user\/v1\/info\/user\/.+/, (_, res, ctx) => res(ctx.json({ result: mockUserSelf }))),
	rest.get(/\/user\/v1\/account\/self/, (_, res, ctx) => res(ctx.json({ result: mockUserSelf }))),
	rest.get(/\/user\/v1\/account\/balance/, (_, res, ctx) =>
		res(ctx.json({ result: { balance: '0' } }))
	),
	rest.get(/\/user\/v1\/account\/transactions/, (_, res, ctx) =>
		res(
			ctx.json({
				data: {
					result: {
						data: [],
						next: { total: 0 },
					},
				},
			})
		)
	),
	rest.get(/\/user\/v1\/wishlist/, (_, res, ctx) => res(ctx.json({ result: null }))),
	rest.get(/\/user\/v1\/newsletter/, (_, res, ctx) => res(ctx.json({ result: null }))),

	rest.post(/\/user\/v1\/auth\/exchange/, (_, res, ctx) =>
		res(
			ctx.json({
				result: {
					access: 'mock-access-token',
					refresh: 'mock-refresh-token',
				},
			})
		)
	),
	rest.post(/\/user\/v1\/auth\/signin/, (_, res, ctx) =>
		res(ctx.json({ result: { nonce: 'mock-nonce-123' } }))
	),
	rest.post(/\/user\/v1\/auth\/verify/, (_, res, ctx) =>
		res(
			ctx.json({
				result: {
					access: 'mock-access-token',
					refresh: 'mock-refresh-token',
				},
			})
		)
	),
	rest.post(/\/user\/v1\/newsletter/, (_, res, ctx) => res(ctx.json({ result: true }))),
	rest.post(/\/user\/v1\/account\/update/, (_, res, ctx) => res(ctx.json({ result: mockUserSelf }))),
	rest.post(/\/user\/v1\/account\/remove/, (_, res, ctx) => res(ctx.json({}))),
	rest.post(/\/user\/v1\/wishlist/, (_, res, ctx) => res(ctx.json({}))),
	rest.post(/\/user\/v1\/user\/upload-avatar/, (_, res, ctx) => res(ctx.json({}))),
	rest.post(/\/user\/v1\/user\/.+\/claim/, (_, res, ctx) => res(ctx.json({}))),
	rest.post(/\/user\/v1\/account\/transactions/, (_, res, ctx) => res(ctx.json({}))),

	// ----- Avatar v1 (/avatar/v1) -----
	rest.post(/\/avatar\/v1\/info/, (_, res, ctx) =>
		res(ctx.json({ result: mockAvatarInfo }))
	),
];
