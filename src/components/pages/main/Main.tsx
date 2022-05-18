import React from 'react';
import { observer } from 'mobx-react-lite';
// import { MainPreSale } from 'components/pages/main/MainPreSale/MainPreSale';
import { MainNovacity } from './MainNovacity/MainNovacity';

export const Main: React.FC = observer(() => {
	// return <MainPreSale />;
	return <MainNovacity />;
});
