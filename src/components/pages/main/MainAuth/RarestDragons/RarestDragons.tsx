import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { GradientText } from 'components/common/GradientText/GradientText';
import { DragonsSlider } from 'components/pages/main/common/DragonsSlider/DragonsSlider';
import { SectionAuthWrapper } from 'components/pages/main/MainAuth/SectionAuthWrapper/SectionAuthWrapper';
import { dragonListParamsToUrlParams } from 'utils/url';
import { EDragonSort, EDragonType, ESortDirection } from 'interfaces/Dragon';
import gradientSvg from 'static/icons/MainPage/rarest-dragons-gradient.svg';
import styles from 'components/pages/main/MainAuth/RarestDragons/RarestDragons.module.scss';
import { langService } from 'services/LangService';
import { dragonsLimit } from 'constants/layout';

export const RarestDragons: React.FC = observer(() => {
	return (
		<SectionAuthWrapper>
			<DragonsSlider
				title={langService.getTranslationReactNode(
					(path) => path('landing', 'rarestDragons', 'header'),
					(t) =>
						t(
							<GradientText svg={gradientSvg} svgClass={styles['rarest__svg']}>
								{langService.getTranslationByPath(
									'landing',
									'rarestDragons',
									'headerInner'
								)}
							</GradientText>
						)
				)}
				description={langService.getTranslationByPath(
					'landing',
					'rarestDragons',
					'description'
				)}
				searchParams={dragonListParamsToUrlParams({
					page: 1,
					from: 0,
					limit: dragonsLimit,
					sortBy: EDragonSort.LIKES,
					sortDirection: ESortDirection.DESC,
					typeFilter: [EDragonType.Legendary],
				})}
				listController={controller.home.rarestDragonListController}
			/>
		</SectionAuthWrapper>
	);
});
