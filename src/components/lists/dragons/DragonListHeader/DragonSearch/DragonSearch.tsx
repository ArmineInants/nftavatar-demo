import React from 'react';
import style from 'components/lists/dragons/DragonListHeader/DragonSearch/DragonSearch.module.scss';
import { observer } from 'mobx-react-lite';
import { SearchLine } from 'components/common/inputs/SearchLine/SearchLine';
import { langService } from 'services/LangService';

interface IDragonSearchProps {
	search: string;
	onSearch: (searchPhrase: string) => void;
}

export const DragonSearch: React.FC<IDragonSearchProps> = observer(({ search, onSearch }) => {
	return (
		<div className={style.dragonSearchWrapper}>
			<SearchLine
				fullWidth={true}
				onInput={(e: any) => onSearch(e.target.value)}
				value={search}
				placeholder={langService.getTranslationByPath(
					'marketplace',
					'filter',
					'searchById'
				)}
			/>
		</div>
	);
});
