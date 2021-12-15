import React from 'react';
import { observer } from 'mobx-react-lite';

import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import { controller } from 'controllers/RootController';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { EDragonSmartListTheme } from '../../../enum/dragonList';

export const Catalog: React.FC = observer(() => {
	const catalogController = controller.marketplaceCatalog.catalog;
	if (!catalogController) return null;

	return (
		<ConstrainedBox>
			<ContentLayout
				title={langService.getTranslationByPath('pages', 'marketplace', 'title')}
				breadcrumbs={[
					{
						link: ERoute.Main,
						text: langService.getTranslationByPath('pages', 'main', 'title'),
					},
					{ text: langService.getTranslationByPath('pages', 'marketplace', 'title') },
				]}
			>
				{/* <DragonSmartList
					theme={EDragonSmartListTheme.DARK_BG}
					listController={catalogController.listController}
					onCardActionClick={catalogController.listController.onActionClick}
					isBackdropLoaderVisible
				/> */}

				{/* Удалить на первом этапе */}
				<DragonSmartList
					theme={EDragonSmartListTheme.DARK_BG}
					listController={catalogController.listController}
					isDummy
				/>
			</ContentLayout>
		</ConstrainedBox>
	);
});
