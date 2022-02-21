import React from 'react';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { StaticLayout } from 'components/pages/static/StaticLayout/StaticLayout';
import { ERoute } from 'enum/route';
import styles from 'components/pages/static/document/Document.module.scss';
import { observer } from 'mobx-react-lite';
import { EAsyncState } from 'enum/async';
import { controller } from 'controllers/RootController';
import { Loader } from 'components/common/Loader/Loader';
import Markdown from 'react-markdown';

export const Document: React.FC = observer(() => {
	const { privacyPolicy, termsOfUse, getDocumentsState } = controller.documents;
	const currentContent =
		controller.router.currentPage === ERoute.TermsOfUse ? termsOfUse : privacyPolicy;
	return (
		<ConstrainedBox>
			<StaticLayout wrapperClass={styles['privacy']} titleClass={styles['privacy__title']}>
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
