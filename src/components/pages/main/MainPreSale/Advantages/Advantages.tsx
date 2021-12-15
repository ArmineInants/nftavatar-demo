import React from 'react';
import cx from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import styles from 'components/pages/main/MainPreSale/Advantages/Advantages.module.scss';

import { langService } from 'services/LangService';

export const Advantages: React.FC = () => {
	return (
		<section className={styles.section}>
			<ConstrainedBox>
				<div className={styles.grid}>
					<div className={cx(styles.owner, styles.gridItem)}>
						<h1 className={styles.title}>
							<span>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'owner',
									'title1'
								)}{' '}
							</span>
							<b>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'owner',
									'title2'
								)}
							</b>
						</h1>
						<p className={styles.subtitle}>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'Advantages',
								'owner',
								'subtitle'
							)}
						</p>
					</div>
					<div className={cx(styles.limited, styles.gridItem)}>
						<h1 className={styles.title}>
							<b>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'limited',
									'title1'
								)}
							</b>{' '}
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'Advantages',
								'limited',
								'title2'
							)}
						</h1>
						<p className={styles.subtitle}>
							{langService.getTranslationByPath(
								'preSale',
								'MainPage',
								'Advantages',
								'limited',
								'subtitle'
							)}
						</p>
					</div>
					<div className={styles.gridBottom}>
						<div className={cx(styles.nft, styles.gridItem)}>
							<h1 className={styles.title}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'nft',
									'title1'
								)}
								<br />
								<b>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'Advantages',
										'nft',
										'title2'
									)}
								</b>
							</h1>
							<p className={styles.subtitle}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'nft',
									'subtitle'
								)}
							</p>
						</div>
						<div className={cx(styles.fight, styles.gridItem)}>
							<h1 className={styles.title}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'fight',
									'title1'
								)}{' '}
								<b>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'Advantages',
										'fight',
										'title2'
									)}
								</b>
							</h1>
							<p className={styles.subtitle}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'fight',
									'subtitle'
								)}
							</p>
						</div>
						<div className={cx(styles.genes, styles.gridItem)}>
							<h1 className={styles.title}>
								<b>
									{langService.getTranslationByPath(
										'preSale',
										'MainPage',
										'Advantages',
										'genes',
										'title1'
									)}
								</b>{' '}
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'genes',
									'title2'
								)}
							</h1>
							<p className={styles.subtitle}>
								{langService.getTranslationByPath(
									'preSale',
									'MainPage',
									'Advantages',
									'genes',
									'subtitle'
								)}
							</p>
						</div>
					</div>
				</div>
			</ConstrainedBox>
		</section>
	);
};
