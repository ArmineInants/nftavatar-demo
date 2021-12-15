import React from 'react';
import { observer } from 'mobx-react-lite';
// import { controller } from 'controllers/RootController';
// import { MainCommon } from 'components/pages/main/MainCommon/MainCommon';
// import { MainAuth } from 'components/pages/main/MainAuth/MainAuth';
import { MainPreSale } from 'components/pages/main/MainPreSale/MainPreSale';

export const Main: React.FC = observer(() => {
	// const { isRegistered } = controller.currentUser;
	// const { isGlobalLoading } = controller;
	// if (isGlobalLoading) {
	// 	return null;
	// }
	// return isRegistered() ? <MainAuth /> : <MainCommon />;
	return <MainPreSale />;
});
