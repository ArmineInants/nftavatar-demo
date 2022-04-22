import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Redirect, Route, Router, Switch } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import cx from 'classnames';
import smoothscroll from 'smoothscroll-polyfill';

import { Header } from 'components/layout/header/Header';
import { Main } from 'components/pages/main/Main';
import { Footer } from 'components/layout/footer/Footer';
import { User } from 'components/pages/user/User';
import { NotFound } from 'components/pages/notFound/NotFound';
import { WindowHead } from 'components/utils/WindowHead/WindowHead';
import { WrongNetworkBanner } from 'components/common/WrongNetworkBanner/WrongNetworkBanner';

import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';

import { ERoute } from 'enum/route';

import { customHistory } from 'utils/history';
import { ModalNest } from 'components/layout/modalNest/ModalNest';
import { Document } from 'components/pages/static/document/Document';
import { CabinetTransactions } from 'components/pages/cabinet/transactions/CabinetTransactions';
import { MaintenanceBanner } from 'components/common/MaintenanceBanner/MaintenanceBanner';
import { viewportScrollTo } from 'utils/viewport';

smoothscroll.polyfill();

const App: React.FC = observer(() => {
	const { currentPage } = controller.router;
	const { isRegistered } = controller.currentUser;
	const { isRightNetwork } = web3Controller;
	const { removeItem } = controller.storage;
	const { closeAllModals } = controller.modal;

	//Чтобы подписка метамаска в приложении не открывалась после логаута
	window.onload = () => removeItem('userLogout');

	const shouldShowWrongNetworkBanner = !isRightNetwork && isRegistered();

	useEffect(() => {
		if (document.location.hash) {
			console.log(document.location.hash.substring(1))
			viewportScrollTo(document.location.hash.substring(1));
		}
	}, []);

	useEffect(() => {
		closeAllModals();
		if (!document.location.hash) {
			window.scrollTo({
				top: 0,
			});
		}
	}, [currentPage]);

	const maintenance = !!controller.appSettings?.maintenance?.enabled;

	if (maintenance) {
		return (
			<Router history={customHistory}>
				<MaintenanceBanner />
			</Router>
		);
	}

	const DefaultContainer = () => (
		<>
			<Header />
			<main
				className={cx(
					'contentWrapper',
					currentPage === ERoute.Main &&
						!shouldShowWrongNetworkBanner &&
						'removeTopPadding'
				)}
			>
				{shouldShowWrongNetworkBanner ? (
					<WrongNetworkBanner />
				) : (
					<Switch>
						<Route path={ERoute.User} component={User} exact strict />
						<Route path={ERoute.CabinetTransactions} component={CabinetTransactions} />

						<Route exact path={ERoute.Main} component={Main} />

						<Route path={ERoute.TermsOfUse} component={Document} />
						<Route path={ERoute.PrivacyPolicy} component={Document} />
						<Route path={ERoute.NotFound} component={NotFound} />

						<Route render={() => <Redirect to={ERoute.NotFound} />} />
					</Switch>
				)}
			</main>
			<Footer />
		</>
	);

	return (
		<Router history={customHistory}>
			<HelmetProvider>
				<Switch>
					<Route component={DefaultContainer} />
				</Switch>
				<ModalNest />
				<WindowHead />
			</HelmetProvider>
		</Router>
	);
});

export default App;
