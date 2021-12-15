// import { langService } from 'services/LangService';

export const MESSAGE_TO_SIGN = 'Prove your dragon identity by signing the code below: ';

export const PLACEHOLDER_JWT = 'PLACEHOLDER_JWT';

export const PROJECT_NAME = 'Novatar';

export const CURRENT_YEAR: string = new Date().getFullYear() + '';

export const GITBOOK_URL = 'https://docs.cryptodragons.com/';

export const PROD_HOSTNAME = 'cryptodragons.com';

export const PRESALE_DATE = 1638118800000;

export const PRESALE_AMOUNTS = {
	epic: 1,
	legendary: 1,
	random: 5,
};
export const FULL_PRESALE_AMOUNT =
	PRESALE_AMOUNTS.epic + PRESALE_AMOUNTS.legendary + PRESALE_AMOUNTS.random;

export const CONTRACT_ADDRESSES = [
	['Dragon Coin', '0xeC512CFF798D59AaeF786f0bD4309811a097a728'],
	['Manager', '0xc713A40AA9bfF56aeE0E8fF9542b758d83af9fEa'],
	['Dragon Token', '0x169aEF56a20710365e38684bBaF9Cb4d645472aF'],
	['Dragon Creator', '0x97B085C3E19ccEA0691Fb7384010F83c9564a92F'],
	['Egg Token', '0x62526469214834e43D5Db11eD0eB131EE7c1823F'],
	['Egg Market', '0x25c5515918F4281EF3Efbd91a56E4700AB8cf893'],
	['Dragon Market', '0xb9DEFA0AFf44b0149B38Cbb3fD431C9d1bd2C3FF'],
	['Arena', '0x6162a1F5cFb871243E8B4Bb48F00F0bBff64F5bC'],
	['Crossbreed', '0xb43141F3a1F9ecbda557af2417bC0C4Ea77452E5'],
];

export const EGGS_STAGING_CONFIG: any = {
	1: {
		random: {
			left: 0,
			price: 0.2,
			sold: 498,
			total: 498,
		},
		epic: {
			left: 0,
			price: 7,
			sold: 1,
			total: 1,
		},
		legendary: {
			left: 0,
			price: 35,
			sold: 1,
			total: 1,
		},
	},
	2: {
		random: {
			left: 998,
			price: 0.5,
			sold: 0,
			total: 998,
		},
		epic: {
			left: 1,
			price: 10,
			sold: 0,
			total: 1,
		},
		legendary: {
			left: 1,
			price: 50,
			sold: 0,
			total: 1,
		},
	},
	3: {
		random: {
			left: 500,
			price: 0.55,
			sold: 0,
			total: 500,
		},
		epic: {
			left: 1,
			price: 11,
			sold: 0,
			total: 1,
		},
		legendary: {
			left: 1,
			price: 55,
			sold: 0,
			total: 1,
		},
	},
};
