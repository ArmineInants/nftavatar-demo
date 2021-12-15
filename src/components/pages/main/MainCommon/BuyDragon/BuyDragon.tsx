import React from 'react';

import { GradientText } from 'components/common/GradientText/GradientText';
import { controller } from 'controllers/RootController';
import { DragonsSlider } from 'components/pages/main/common/DragonsSlider/DragonsSlider';
import { SectionCommonWrapper } from 'components/pages/main/MainCommon/SectionCommonWrapper/SectionCommonWrapper';
import gradientSvg from 'static/icons/MainPage/buy-yourself-gradient.svg';
import styles from 'components/pages/main/MainCommon/BuyDragon/BuyDragon.module.scss';
import { observer } from 'mobx-react-lite';
import { langService } from 'services/LangService';
import { EDragonStatus } from 'enum/DragonStatus';
import { dragonListParamsToUrlParams } from 'utils/url';

export const BuyDragon: React.FC = observer(() => {
	return (
		<SectionCommonWrapper
			title={langService.getTranslationByPath('common', 'startNow')}
			paddingTop={281}
			titleTop={107}
			id={'parallax-home-5'}
		>
			<DragonsSlider
				title={langService.getTranslationReactNode(
					(path) => path('landing', 'buyDragon', 'header'),
					(t) =>
						t(
							<GradientText svg={gradientSvg} svgClass={styles['buy-dragon__svg']}>
								{langService.getTranslationByPath(
									'landing',
									'buyDragon',
									'headerInner'
								)}
							</GradientText>
						)
				)}
				description={langService.getTranslationByPath(
					'landing',
					'buyDragon',
					'description'
				)}
				buttonText={langService.getTranslationByPath('common', 'goMarket')}
				buttonClass={styles['buy-dragon__button']}
				listController={controller.home.buyDragonListController}
				searchParams={dragonListParamsToUrlParams({
					status: [EDragonStatus.Selling],
				})}
			/>
		</SectionCommonWrapper>
	);
});
