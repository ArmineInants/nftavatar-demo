import { format } from 'date-fns';

export const MESSAGE_TO_SIGN = 'Prove your Meta Identity and Sign Below!';

export const PLACEHOLDER_JWT = 'PLACEHOLDER_JWT';

export const PROJECT_NAME = 'Novatar';

export const CURRENT_YEAR: string = new Date().getFullYear() + '';

export const GITBOOK_URL = 'https://docs.thenovatar.com/';

export const PROD_HOSTNAME = 'thenovatar.com';

export const NOVATAR_URL = process.env.NOVATAR_S3_CDN_URL || 'https://images-gcl.nftbaby.dev';

// export const PUBLICSALE_DATE = 1649088000000; //real presale date, uncomment to turn on timer
export const PUBLICSALE_DATE = 1658595600000;

enum ESaleStageState {
	Pending,
	Live,
	SoldOut,
}

export const PRESALE_AMOUNTS = 5;

export const PUBLICSALE_AMOUNTS = 5;

export const STAGING_CONFIG = {
	1: {
		left: 1500,
		price: 0.1,
		sold: 0,
		total: 1500,
	},
	2: {
		left: 1500,
		price: 0.1,
		sold: 0,
		total: 1500,
	},
};

export const STEPS_CONFIG = {
	1: [
		{
			state: ESaleStageState.SoldOut,
			price: 0.1,
			quantity: 1500,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.11,
			quantity: 500,
			isActive: true,
			title: format(PUBLICSALE_DATE, 'MMMM d'),
		},
		{
			state: ESaleStageState.Pending,
			price: 0.12,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.13,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.14,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.15,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.16,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.17,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.18,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.19,
			quantity: 1000,
		},
	],
	2: [
		{
			state: ESaleStageState.Pending,
			price: 0.2,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.21,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.22,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.23,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.24,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.25,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.26,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.27,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.28,
			quantity: 1000,
		},
		{
			state: ESaleStageState.Pending,
			price: 0.29,
			quantity: 1000,
		},
	],
};

export const CONTRACT_ADDRESSES = [
	['novatar TOKEN', '0xC4BF56FF8000F0864C8298eA7FDbcbb7376DA357'],
	['novatar Market', '0x616a549dAc470585D32A119649039f2e09c2098e'],
];
