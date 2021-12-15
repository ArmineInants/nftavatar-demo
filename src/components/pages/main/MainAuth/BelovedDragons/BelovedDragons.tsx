import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { GradientText } from 'components/common/GradientText/GradientText';
import { DragonsSlider } from 'components/pages/main/common/DragonsSlider/DragonsSlider';
import { SectionAuthWrapper } from 'components/pages/main/MainAuth/SectionAuthWrapper/SectionAuthWrapper';
import { dragonListParamsToUrlParams } from 'utils/url';
import { EDragonSort, ESortDirection } from 'interfaces/Dragon';
import gradientSvg from 'static/icons/MainPage/beloved-dragons-gradient.svg';
import styles from 'components/pages/main/MainAuth/BelovedDragons/BelovedDragons.module.scss';
import { langService } from 'services/LangService';
import { dragonsLimit } from 'constants/layout';

export const BelovedDragons: React.FC = observer(() => {
	return (
		<SectionAuthWrapper>
			<DragonsSlider
				title={langService.getTranslationReactNode(
					(path) => path('landing', 'belovedDragons', 'header'),
					(t) =>
						t(
							<GradientText svg={gradientSvg} svgClass={styles['beloved__svg']}>
								{langService.getTranslationByPath(
									'landing',
									'belovedDragons',
									'headerInner'
								)}
							</GradientText>
						)
				)}
				description={langService.getTranslationByPath(
					'landing',
					'belovedDragons',
					'description'
				)}
				searchParams={dragonListParamsToUrlParams({
					page: 1,
					from: 0,
					limit: dragonsLimit,
					sortBy: EDragonSort.LIKES,
					sortDirection: ESortDirection.DESC,
				})}
				listController={controller.home.belovedDragonListController}
			/>
		</SectionAuthWrapper>
	);
});
