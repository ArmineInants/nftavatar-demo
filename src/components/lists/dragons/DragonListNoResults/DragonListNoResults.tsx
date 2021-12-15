import React from 'react';
import { SearchIcon } from 'components/common/icons/SearchIcon';
import style from 'components/lists/dragons/DragonListNoResults/DragonListNoResults.module.scss';
import { langService } from 'services/LangService';

export const DragonListNoResults: React.FC = () => {
	return (
		<div className={style.dragonListNoResultsWrapper}>
			<SearchIcon />
			<h1 className={'headline-semi-small-font'}>
				{langService.getTranslationByPath('marketplace', 'noResults', 'title')}
			</h1>
			<span className={'body-medium-font moon-font-color'}>
				{langService.getTranslationByPath('marketplace', 'noResults', 'disclaimer')}
			</span>
		</div>
	);
};
