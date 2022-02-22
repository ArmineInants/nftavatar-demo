import { observer } from 'mobx-react-lite';
import { Route, Switch } from 'react-router';
import { Redirect } from 'react-router-dom';
import { ERoute } from 'enum/route';
import { CabinetSettings } from 'components/pages/cabinet/settings/CabinetSettings';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { controller } from 'controllers/RootController';
import { CabinetTransactions } from 'components/pages/cabinet/transactions/CabinetTransactions';
import { getReplacedUrlById } from 'utils/url';
import { NotFound } from 'components/pages/notFound/NotFound';
import style from 'components/pages/cabinet/Cabinet.module.scss';

export const Cabinet = observer(() => {
	const user = controller.currentUser;

	if (controller.isGlobalLoading) {
		return null;
	}

	if (!user.isRegistered() || !user.walletId) {
		return <Redirect to={ERoute.Main} />;
	}

	if (window.location.pathname === ERoute.Cabinet)
		return (
			<Redirect
				to={getReplacedUrlById(ERoute.User, user.walletId === null ? '' : user.walletId)}
			/>
		);

	return (
		<ConstrainedBox wrapperClass={style.wrapper} boxClass={style.box}>
			<Switch>
				<Route exact path={ERoute.CabinetSettings} component={CabinetSettings} />
				<Route exact path={ERoute.CabinetTransactions} component={CabinetTransactions} />
				<Route component={NotFound} />
			</Switch>
		</ConstrainedBox>
	);
});
