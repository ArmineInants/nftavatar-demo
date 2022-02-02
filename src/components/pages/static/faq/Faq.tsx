import React from 'react';
// import cx from 'classnames';
// import Markdown from 'react-markdown';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { StaticLayout } from 'components/pages/static/StaticLayout/StaticLayout';
// import { Accordion } from 'components/common/Accordion/Accordion';
// import { AccordionItem } from 'components/common/Accordion/AccordionItem/AccordionItem';
import { ERoute } from 'enum/route';
import styles from 'components/pages/static/faq/Faq.module.scss';
import { langService } from 'services/LangService';
// import { map } from 'lodash';
// import en from 'constants/translationSource/en.json';

// type TFaq = {
// 	[sectionNumber: string]: {
// 		section: string;
// 		questions: {
// 			[questionNumber: string]: {
// 				question: string;
// 				answer: string;
// 			};
// 		};
// 	};
// };

// const FAQ_DATA: TFaq = en.faq.questions;

export const Faq: React.FC = () => {
	return (
		<ConstrainedBox>
			<StaticLayout
				title={langService.getTranslationByPath('pages', 'faq', 'title')}
				wrapperClass={styles['faq']}
				breadcrumbs={[
					{
						text: langService.getTranslationByPath('pages', 'main', 'title'),
						link: ERoute.Main,
					},
					{
						text: langService.getTranslationByPath('pages', 'faq', 'title'),
					},
				]}
			>
				{/* {map(FAQ_DATA, (item) => (
					<div key={item.section} className={styles['faq__item']}>
						<h2
							className={cx(
								styles['faq__item-title'],
								'headline-micro-font',
								'primary-font-color'
							)}
						>
							{item.section}
						</h2>
						<Accordion>
							{map(item.questions, ({ question, answer }) => (
								<AccordionItem
									key={question}
									title={question}
									content={<Markdown>{answer}</Markdown>}
								/>
							))}
						</Accordion>
					</div>
				))} */}
			</StaticLayout>
		</ConstrainedBox>
	);
};
