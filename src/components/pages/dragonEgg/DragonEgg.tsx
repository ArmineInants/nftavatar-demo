import React from 'react';

import style from 'components/pages/dragonEgg/DragonEgg.module.scss';
import { controller } from 'controllers/RootController';
import { NotFound } from 'components/pages/notFound/NotFound';
import { EPageStatuses } from 'enum/pageStatus';
import { BackdropLoader } from 'components/common/Loader/BackdropLoader/BackdropLoader';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ERoute } from 'enum/route';
import { langService } from 'services/LangService';
import { ContentLayout } from 'components/layout/contentLayout/ContentLayout';
import { EggCard } from 'components/pages/dragonEgg/EggCard/EggCard';
import { observer } from 'mobx-react-lite';
import { EggName } from 'components/pages/dragonEgg/EggName/EggName';
import { EggBio } from 'components/pages/dragonEgg/EggBio/EggBio';

export const DragonEgg: React.FC = observer(() => {
	const { eggPage, eggsBreakTime } = controller;

	if (!eggPage) {
		return null;
	}

	const { eggId } = eggPage;

	const egg = controller.getEggFromStore(eggId);

	if (!egg) {
		return null;
	}

	if (eggPage.isPageNotFound()) {
		return <NotFound />;
	}

	if (eggPage.loadingStatus === EPageStatuses.LOADING) {
		return <BackdropLoader />;
	}

	const canUserManageEgg = egg.isUsersEgg();
	const canUserBreakEgg = eggsBreakTime !== null && eggsBreakTime <= new Date().valueOf();

	return (
		<ConstrainedBox>
			<ContentLayout
				breadcrumbs={[
					{
						link: ERoute.Main,
						text: langService.getTranslationByPath('pages', 'main', 'title'),
					},
					{
						link: ERoute.Marketplace,
						text: langService.getTranslationByPath('pages', 'marketplace', 'title'),
					},
					{
						text: 'Dragon egg',
					},
				]}
				breadcrumbsClass={style.breadcrumbs}
			>
				<div className={style.eggInfo}>
					<EggCard
						type={egg.type}
						id={egg.id}
						image={egg.image}
						canUserManageEgg={canUserManageEgg}
						canUserBreakEgg={canUserBreakEgg}
						eggsBreakTime={eggsBreakTime || 0}
						hatchEgg={egg.hatchEgg}
						transactionState={egg.transactionState}
					/>
					<div className={style.eggContent}>
						<EggName id={egg.id} openShare={controller.share.openShare} />
						<EggBio
							biography={egg.biography}
							canUserManageEgg={canUserManageEgg}
							owner={egg.owner}
						/>
					</div>
				</div>
			</ContentLayout>
		</ConstrainedBox>
	);
});
