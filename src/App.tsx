import React, { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Redirect, Route, Router, Switch } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import cx from 'classnames';

import { Header } from 'components/layout/header/Header';
import { Main } from 'components/pages/main/Main';
// import { Cabinet } from 'components/pages/cabinet/Cabinet';
// import { Catalog } from 'components/pages/catalog/Catalog';
import { Footer } from 'components/layout/footer/Footer';
// import { Dragon } from 'components/pages/dragon/Dragon';
// import { User } from 'components/pages/user/User';
// import { Arena } from 'components/pages/arena/Arena';
import { ModalNest } from 'components/layout/modalNest/ModalNest';
import { NotFound } from 'components/pages/notFound/NotFound';
// import { TestPage } from 'components/pages/_testArea/TestPage';
// import { SellDragon } from 'components/pages/sellDragon/SellDragon';
// import { BreedDragon } from 'components/pages/breedDragon/BreedDragon';
// import { PutForSiring } from 'components/pages/putForSiring/PutForSiring';
import { WindowHead } from 'components/utils/WindowHead/WindowHead';
// import { About } from 'components/pages/static/about/About';
// import { LatestUpdates } from 'components/pages/static/latestUpdates/LatestUpdates';
// import { WaitingFighters } from 'components/pages/waitingFighters/WaitingFighters';
//import { FightPreparing } from 'components/pages/fightPreparing/FightPreparing';

import { WrongNetworkBanner } from 'components/common/WrongNetworkBanner/WrongNetworkBanner';

import { controller } from 'controllers/RootController';
import { web3Controller } from 'controllers/Web3Controller';

import { ERoute } from 'enum/route';

import { customHistory } from 'utils/history';
// import { WrapperForChat } from 'components/pages/arena/WrapperForChat/WrapperForChat';
// import { DragonArena } from 'components/pages/dragonArena/DragonArena';
//import { DragonBattle } from 'components/pages/dragonBattle/DragonBattle';
//import { DragonEgg } from 'components/pages/dragonEgg/DragonEgg';
// import { Overlay } from 'components/common/Overlay/Overlay';
// import { Faq } from 'components/pages/static/faq/Faq';
// import { LatestUpdates } from 'components/pages/static/latestUpdates/LatestUpdates';
// import { Document } from 'components/pages/static/document/Document';

const App: React.FC = observer(() => {
	const { currentPage } = controller.router;
	const { isRegistered } = controller.currentUser;
	const { isRightNetwork } = web3Controller;

	const shouldShowWrongNetworkBanner = !isRightNetwork && isRegistered();

	useEffect(() => {
		window.scrollTo({
			top: 0,
		});
	}, [currentPage]);

	/*	const DragonsBattleContainer = () => (
		<>
			<Route
				path={ERoute.ArenaBattle}
				render={() => (
					<WrapperForChat>
						<DragonBattle />
					</WrapperForChat>
				)}
			/>
		</>
	);*/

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
						{/* <Route
							exact
							path={ERoute.Marketplace}
							component={() => <Overlay type="marketplace" />}
						/> */}
						{/* <Route path={ERoute.Marketplace} component={Catalog} /> */}
						{/* <Route path={ERoute.Cabinet} component={Cabinet} /> */}
						{/*<Route path={ERoute.Dragon} component={Dragon} />*/}
						{/*<Route path={ERoute.SellDragon} component={SellDragon} />*/}

						{/*<Route
							path={ERoute.BreedDragon}
							component={() => <Overlay type="breed" />}
						/>*/}
						{/* <Route path={ERoute.BreedDragon} component={BreedDragon} /> */}

						{/*<Route
							path={ERoute.PutOnSiring}
							component={() => <Overlay type="sire" />}
						/>*/}
						{/* <Route path={ERoute.PutOnSiring} component={PutForSiring} /> */}

						{/*<Route path={ERoute.ArenaDragonControl} component={DragonArena} />*/}
						{/* <Route path={ERoute.User} component={User} /> */}
						{/* <Route path={ERoute.Faq} component={Faq} /> */}
						{/*<Route path={ERoute.DragonEgg} component={DragonEgg} />*/}

						{/* <Route
							exact
							path={ERoute.Arena}
							component={() => <Overlay type="arena" />}
						/> */}
						{/* <Route exact path={ERoute.Arena} component={Arena} /> */}

						{/*<Route
							path={ERoute.ArenaWaitingFighters}
							render={() => (
								<WrapperForChat>
									<WaitingFighters />
								</WrapperForChat>
							)}
						/>*/}
						{/*<Route
							path={ERoute.ArenaFightPreparing}
							render={() => (
								<WrapperForChat>
									<FightPreparing />
								</WrapperForChat>
							)}
						/>*/}
						{/*<Route
							path={ERoute.ArenaBattle}
							render={() => (
								<WrapperForChat>
									<DragonBattle />
								</WrapperForChat>
							)}
						/>*/}

						<Route exact path={ERoute.Main} component={Main} />
						{/* <Route path={ERoute.About} component={About} /> */}
						{/* <Route path={ERoute.LatestUpdates} component={LatestUpdates} /> */}

						{/* <Route path={ERoute.TermsOfUse} component={Document} />
						<Route path={ERoute.PrivacyPolicy} component={Document} /> */}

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
				{/* TODO messenger - контейнер для батл инвайта */}
				{/*<div id="messenger" />*/}

				<Switch>
					{/*<Route
						path={ERoute.ArenaFightPreparing}
						render={() => (
							<WrapperForChat>
								<FightPreparing />
							</WrapperForChat>
						)}
					/>
					<Route path={ERoute.ArenaBattle} component={DragonsBattleContainer} />*/}
					<Route component={DefaultContainer} />
				</Switch>
				<ModalNest />
				<WindowHead />
			</HelmetProvider>
		</Router>
	);
});

export default App;
