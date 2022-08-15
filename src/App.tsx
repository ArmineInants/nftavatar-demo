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
import Comics from 'components/pages/Comics';
// import Graffiti from 'components/pages/Graffiti';

import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';

import { ERoute } from 'enum/route';

import { customHistory } from 'utils/history';
import { ModalNest } from 'components/layout/modalNest/ModalNest';
import { Document } from 'components/pages/static/document/Document';
import { CabinetTransactions } from 'components/pages/cabinet/transactions/CabinetTransactions';
import { MaintenanceBanner } from 'components/common/MaintenanceBanner/MaintenanceBanner';
import { DebugInfoPage } from './components/pages/_debug-info-page';
import { useWindowDimensions } from 'hooks/useWindowDimensions';

// для chrome под ОС window, принудительно включить полиффил плавного скролла
// причина: на chrome под управлением ОС window, не работает стандартный behavior: smooth
// if (isWindowsOS() && isChrome()) {
//   // @ts-ignore
// 	window.__forceSmoothScrollPolyfill__ = true;
// }
smoothscroll.polyfill();
const isNovacityMode = false;

const App: React.FC = observer(() => {
	const { currentPage, prevPage } = controller.router;
	const { isRegistered } = controller.currentUser;
	const { isRightNetwork } = web3Controller;
	const { removeItem } = controller.storage;
	const { closeAllModals } = controller.modal;
	const {width} = useWindowDimensions();

	//Чтобы подписка метамаска в приложении не открывалась после логаута
	window.onload = () => removeItem('userLogout');

	const shouldShowWrongNetworkBanner = !isRightNetwork && isRegistered();

	useEffect(() => {
		closeAllModals();
		if (!document.location.hash && (currentPage !== ERoute.Main || prevPage === null)) {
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

	return (
		<Router history={customHistory}>
			<HelmetProvider>
				{
					currentPage !== ERoute.Graffiti && (
						<Header width={width} />
					)
				}
				<main
					className={cx(
						'contentWrapper',
						currentPage === ERoute.Main &&
						!shouldShowWrongNetworkBanner &&
						'removeTopPadding'
						)}
					id={`${width}-main`}
				>
					{shouldShowWrongNetworkBanner ? (
						<WrongNetworkBanner />
					) : (
						<Switch>
							<Route path={ERoute.User} component={User} exact strict />
							<Route path={ERoute.DebugInfo} component={DebugInfoPage} />
							<Route path={ERoute.CabinetTransactions} component={CabinetTransactions} />

							<Route exact path={ERoute.Main} component={Main} />

							{/* <Route path={ERoute.Graffiti} component={Graffiti} /> */}
							<Route path={ERoute.Comics} component={Comics} />

							<Route path={ERoute.TermsOfUse} component={Document} />
							<Route path={ERoute.PrivacyPolicy} component={Document} />
							<Route path={ERoute.NotFound} component={NotFound} />

							<Route render={() => <Redirect to={ERoute.NotFound} />} />
						</Switch>
					)}
					<ModalNest />
					<WindowHead />
				</main>
				{
					((currentPage !== ERoute.Graffiti) || shouldShowWrongNetworkBanner) && (
						<Footer
							transparent={!shouldShowWrongNetworkBanner && currentPage === ERoute.Main && isNovacityMode}
							id={`${width}-footer`}
						/>
					)
				}
			</HelmetProvider>
		</Router>
	);
});

export default App;
