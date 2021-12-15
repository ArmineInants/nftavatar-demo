import React from 'react';
import { observer } from 'mobx-react-lite';

import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import { controller } from 'controllers/RootController';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { ERoute } from 'enum/route';
import { EDragonListType } from 'interfaces/Dragon';
import { langService } from 'services/LangService';
import styles from 'components/pages/waitingFighters/WaitingFighters.module.scss';

export const WaitingFighters: React.FC = observer(() => {
	const { catalog } = controller.arenaCatalog;

	return (
		<ConstrainedBox boxClass={styles.catalogBox}>
			<ContentLayout
				title={langService.getTranslationByPath('pages', 'fighters', 'title')}
				breadcrumbs={[
					{
						link: ERoute.Main,
						text: langService.getTranslationByPath('pages', 'main', 'title'),
					},
					{
						link: ERoute.Arena,
						text: langService.getTranslationByPath('pages', 'arena', 'title'),
					},
					{ text: langService.getTranslationByPath('pages', 'fighters', 'title') },
				]}
			>
				<DragonSmartList
					listController={catalog.listController}
					onCardActionClick={catalog.listController.onActionClick}
					onCardClick={catalog.listController.onPreviewDragonClick}
					dragonListType={EDragonListType.WAITING_DRAGONS}
					isGoalVisible={false}
					isTypeAndAttributesVisible
					isBattlesWonVisible
					isBirthdayVisible
					isBackdropLoaderVisible
				/>
			</ContentLayout>
		</ConstrainedBox>
	);
});
