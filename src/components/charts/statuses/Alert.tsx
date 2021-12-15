import React from 'react';

import style from 'components/charts/statuses/Alert.module.scss';

import DangerIcon from 'static/icons/Danger.svg';
import { langService } from 'services/LangService';

export const Alert: React.FC = () => {
	return (
		<div className={style.alertInformer}>
			<img src={DangerIcon} alt="" />
			<div className={style.messageContainer}>
				<h6 className="body-small-font primary-font-color">
					{langService.getTranslationByPath('dragon', 'auctionIssue')}
				</h6>
				<p className="body-small-font ghost-primary-font-color">
					{langService.getTranslationByPath('dragon', 'auctionIssueDescription')}
				</p>
			</div>
		</div>
	);
};
