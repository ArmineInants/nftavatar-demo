import React from 'react';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { StaticLayout } from 'components/pages/static/StaticLayout/StaticLayout';
import { ERoute } from 'enum/route';
import styles from 'components/pages/static/document/Document.module.scss';
// import { langService } from 'services/LangService';
import { observer } from 'mobx-react-lite';
import { EAsyncState } from 'enum/async';
import { controller } from 'controllers/RootController';
import { Loader } from 'components/common/Loader/Loader';
import Markdown from 'react-markdown';

// FULL [loc]
export const Document: React.FC = observer(() => {
	const { privacyPolicy, termsOfUse, getDocumentsState } = controller.documents;
	const currentContent =
		controller.router.currentPage === ERoute.TermsOfUse ? termsOfUse : privacyPolicy;
	// const breadCrumbsText =
	// 	controller.router.currentPage === ERoute.TermsOfUse
	// 		? langService.getTranslationByPath('pages', 'terms', 'title')
	// 		: langService.getTranslationByPath('pages', 'privacy', 'title');
	return (
		<ConstrainedBox>
			<StaticLayout
				wrapperClass={styles['privacy']}
				titleClass={styles['privacy__title']}
				// breadcrumbs={[
				// 	{
				// 		text: langService.getTranslationByPath('pages', 'main', 'title'),
				// 		link: ERoute.Main,
				// 	},
				// 	{
				// 		text: breadCrumbsText,
				// 	},
				// ]}
			>
				<div className={styles['document__content']}>
					{getDocumentsState === EAsyncState.PENDING ? (
						<Loader isActive />
					) : (
						<Markdown linkTarget={'_blank'}>{currentContent}</Markdown>
					)}
				</div>
			</StaticLayout>
		</ConstrainedBox>
	);
});
