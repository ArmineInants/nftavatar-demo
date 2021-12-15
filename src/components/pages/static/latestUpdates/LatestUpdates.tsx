import React from 'react';
import { observer } from 'mobx-react-lite';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { StaticLayout } from 'components/pages/static/StaticLayout/StaticLayout';
import { controller } from 'controllers/RootController';
import { NotFoundBanner } from 'components/common/NotFoundBanner/NotFoundBanner';
import { UpdateItem } from 'components/pages/static/latestUpdates/UpdateItem/UpdateItem';
import { Loader } from 'components/common/Loader/Loader';
import { ERoute } from 'enum/route';
import { EAsyncState } from 'enum/async';
import styles from 'components/pages/static/latestUpdates/LatestUpdates.module.scss';
import { langService } from 'services/LangService';

export const LatestUpdates: React.FC = observer(() => {
	const { updates, getLatestUpdatesState } = controller.latestUpdates;

	return (
		<ConstrainedBox>
			<StaticLayout
				title={langService.getTranslationByPath('pages', 'latestUpdates', 'title')}
				wrapperClass={styles['updates']}
				breadcrumbs={[
					{
						text: langService.getTranslationByPath('pages', 'main', 'title'),
						link: ERoute.Main,
					},
					{
						text: langService.getTranslationByPath('pages', 'latestUpdates', 'title'),
					},
				]}
			>
				<div className={styles['updates__content']}>
					{getLatestUpdatesState === EAsyncState.ERROR ? (
						<NotFoundBanner
							title={langService.getTranslationByPath('latestUpdates', 'noUpdates')}
						/>
					) : (getLatestUpdatesState === EAsyncState.IDLE && updates.length === 0) ||
					  getLatestUpdatesState === EAsyncState.PENDING ? (
						<Loader isActive />
					) : (
						updates.map((update, index) => <UpdateItem key={index} update={update} />)
					)}
				</div>
			</StaticLayout>
		</ConstrainedBox>
	);
});
