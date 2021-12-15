import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { EggCard } from 'components/pages/main/MainPreSale/AvailableEggs/EggCard/EggCard';
import { langService } from 'services/LangService';
import { EEggType } from 'interfaces/Egg';
import { controller } from 'controllers/RootController';
import styles from 'components/pages/main/MainPreSale/AvailableEggs/AvailableEggs.module.scss';

import legendaryDragonPng from 'static/images/MainPage/available-eggs/legendary-dragon-egg.png';
import legendaryDragonPng2x from 'static/images/MainPage/available-eggs/legendary-dragon-egg@2x.png';
import legendaryDragonWebp from 'static/images/MainPage/available-eggs/legendary-dragon-egg.webp';
import legendaryDragonWebp2x from 'static/images/MainPage/available-eggs/legendary-dragon-egg@2x.webp';
import legendaryDragonMobilePng from 'static/images/MainPage/available-eggs/legendary-dragon-egg-mobile.png';
import legendaryDragonMobilePng2x from 'static/images/MainPage/available-eggs/legendary-dragon-egg-mobile@2x.png';
import legendaryDragonMobileWebp from 'static/images/MainPage/available-eggs/legendary-dragon-egg-mobile.webp';
import legendaryDragonMobileWebp2x from 'static/images/MainPage/available-eggs/legendary-dragon-egg-mobile@2x.webp';

import epicDragonPng from 'static/images/MainPage/available-eggs/epic-dragon-egg.png';
import epicDragonPng2x from 'static/images/MainPage/available-eggs/epic-dragon-egg@2x.png';
import epicDragonWebp from 'static/images/MainPage/available-eggs/epic-dragon-egg.webp';
import epicDragonWebp2x from 'static/images/MainPage/available-eggs/epic-dragon-egg@2x.webp';
import epicDragonMobilePng from 'static/images/MainPage/available-eggs/epic-dragon-egg-mobile.png';
import epicDragonMobilePng2x from 'static/images/MainPage/available-eggs/epic-dragon-egg-mobile@2x.png';
import epicDragonMobileWebp from 'static/images/MainPage/available-eggs/epic-dragon-egg-mobile.webp';
import epicDragonMobileWebp2x from 'static/images/MainPage/available-eggs/epic-dragon-egg-mobile@2x.webp';

import randomDragonPng from 'static/images/MainPage/available-eggs/random-dragon-egg.png';
import randomDragonPng2x from 'static/images/MainPage/available-eggs/random-dragon-egg@2x.png';
import randomDragonWebp from 'static/images/MainPage/available-eggs/random-dragon-egg.webp';
import randomDragonWebp2x from 'static/images/MainPage/available-eggs/random-dragon-egg@2x.webp';
import randomDragonMobilePng from 'static/images/MainPage/available-eggs/random-dragon-egg-mobile.png';
import randomDragonMobilePng2x from 'static/images/MainPage/available-eggs/random-dragon-egg-mobile@2x.png';
import randomDragonMobileWebp from 'static/images/MainPage/available-eggs/random-dragon-egg-mobile.webp';
import randomDragonMobileWebp2x from 'static/images/MainPage/available-eggs/random-dragon-egg-mobile@2x.webp';

export interface IEggTypeCard {
	type: EEggType;
	description: string[];
	tooltip: string;
	currentCost: string;
	eggsLeft: number;
	eggsTotal: number;
	images: {
		srcPng: string;
		srcPng2x: string;
		srcWebp: string;
		srcWebp2x: string;
		srcMobilePng: string;
		srcMobilePng2x: string;
		srcMobileWebp: string;
		srcMobileWebp2x: string;
	};
}

export const AvailableEggs: React.FC = observer(() => {
	const EGGS = [
		{
			type: EEggType.Legendary,
			description: [
				langService.getTranslationByPath(
					'preSale',
					'availableEggs',
					'legendary',
					'description1'
				),
				langService.getTranslationByPath(
					'preSale',
					'availableEggs',
					'legendary',
					'description2'
				),
			],
			tooltip: langService.getTranslationByPath(
				'preSale',
				'availableEggs',
				'legendary',
				'tooltip'
			),
			currentCost: '120',
			eggsLeft: controller.eggsCounts.legendary_egg_count_left,
			eggsTotal: controller.eggsCounts.legendary_egg_count_total,
			images: {
				srcPng: legendaryDragonPng,
				srcPng2x: legendaryDragonPng2x,
				srcWebp: legendaryDragonWebp,
				srcWebp2x: legendaryDragonWebp2x,
				srcMobilePng: legendaryDragonMobilePng,
				srcMobilePng2x: legendaryDragonMobilePng2x,
				srcMobileWebp: legendaryDragonMobileWebp,
				srcMobileWebp2x: legendaryDragonMobileWebp2x,
			},
		},
		{
			type: EEggType.Epic,
			description: [
				langService.getTranslationByPath(
					'preSale',
					'availableEggs',
					'epic',
					'description1'
				),
				langService.getTranslationByPath(
					'preSale',
					'availableEggs',
					'epic',
					'description2'
				),
			],
			tooltip: langService.getTranslationByPath(
				'preSale',
				'availableEggs',
				'epic',
				'tooltip'
			),
			currentCost: '20',
			eggsLeft: controller.eggsCounts.epic_egg_count_left,
			eggsTotal: controller.eggsCounts.epic_egg_count_total,
			images: {
				srcPng: epicDragonPng,
				srcPng2x: epicDragonPng2x,
				srcWebp: epicDragonWebp,
				srcWebp2x: epicDragonWebp2x,
				srcMobilePng: epicDragonMobilePng,
				srcMobilePng2x: epicDragonMobilePng2x,
				srcMobileWebp: epicDragonMobileWebp,
				srcMobileWebp2x: epicDragonMobileWebp2x,
			},
		},
		{
			type: EEggType.Random,
			description: [
				langService.getTranslationByPath(
					'preSale',
					'availableEggs',
					'random',
					'description'
				),
			],
			tooltip: langService.getTranslationByPath(
				'preSale',
				'availableEggs',
				'random',
				'tooltip'
			),
			currentCost: '1',
			eggsLeft: controller.eggsCounts.random_egg_count_left,
			eggsTotal: controller.eggsCounts.random_egg_count_total,
			images: {
				srcPng: randomDragonPng,
				srcPng2x: randomDragonPng2x,
				srcWebp: randomDragonWebp,
				srcWebp2x: randomDragonWebp2x,
				srcMobilePng: randomDragonMobilePng,
				srcMobilePng2x: randomDragonMobilePng2x,
				srcMobileWebp: randomDragonMobileWebp,
				srcMobileWebp2x: randomDragonMobileWebp2x,
			},
		},
	];

	return (
		<section className={styles.section}>
			<ConstrainedBox boxClass={styles.sectionBox}>
				<div className={styles.eclipse} />
				<div className={styles.header}>
					<h2 className={cx(styles.title, 'sky-font-color')}>
						{langService.getTranslationByPath('preSale', 'availableEggs', 'title')}
					</h2>
					<p className="body-semi-large-font ghost-white-font-color">
						{langService.getTranslationByPath('preSale', 'availableEggs', 'subtitle')}
					</p>
				</div>
				<div className={styles.content}>
					{EGGS.map((egg) => (
						<EggCard key={egg.type} {...egg} />
					))}
				</div>
			</ConstrainedBox>
		</section>
	);
});
