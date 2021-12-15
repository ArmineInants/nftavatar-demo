import React from 'react';
import cx from 'classnames';

import { langService } from 'services/LangService';
import changeNetwork from 'static/images/WrongNetwork/changeNetwork.svg';
import style from 'components/common/WrongNetworkBanner/WrongNetworkBanner.module.scss';

export const WrongNetworkBanner: React.FC = () => {
	return (
		<div className={style.wrongNetworkBanner}>
			<div className={style.wrongNetworkBanner__wrapper}>
				<h1 className="headline-small-font sky-font-color">
					{langService.getTranslationByPath('wrongNetwork', 'title')}
				</h1>
				<h4
					className={cx(
						'button-large-font',
						'simple-font-color',
						style.wrongNetworkBanner__subtitle
					)}
				>
					{langService.getTranslationByPath('wrongNetwork', 'subtitle')}{' '}
					<span className="seer-font-color">
						{langService.getTranslationByPath('common', 'mainEthereumNetwork')}
					</span>
					.
				</h4>
				<img
					className={style.wrongNetworkBanner__image}
					src={changeNetwork}
					alt="Change the network instructions"
				/>
			</div>
		</div>
	);
};
