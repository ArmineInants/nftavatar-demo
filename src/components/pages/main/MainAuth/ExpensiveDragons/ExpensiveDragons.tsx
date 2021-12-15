import React from 'react';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';
import { GradientText } from 'components/common/GradientText/GradientText';
import { DragonsSlider } from 'components/pages/main/common/DragonsSlider/DragonsSlider';
import { SectionAuthWrapper } from 'components/pages/main/MainAuth/SectionAuthWrapper/SectionAuthWrapper';
import { dragonListParamsToUrlParams } from 'utils/url';
import { EDragonSort, ESortDirection } from 'interfaces/Dragon';
import gradientSvg from 'static/icons/MainPage/expensive-dragons-gradient.svg';
import styles from 'components/pages/main/MainAuth/ExpensiveDragons/ExpensiveDragons.module.scss';
import { langService } from 'services/LangService';
import { dragonsLimit } from 'constants/layout';
import { EDragonStatus } from 'enum/DragonStatus';

export const ExpensiveDragons: React.FC = observer(() => {
	return (
		<SectionAuthWrapper>
			<DragonsSlider
				title={langService.getTranslationReactNode(
					(path) => path('landing', 'expensiveDragons', 'header'),
					(t) =>
						t(
							<GradientText svg={gradientSvg} svgClass={styles['expensive__svg']}>
								{langService.getTranslationByPath(
									'landing',
									'expensiveDragons',
									'headerInner'
								)}
							</GradientText>
						)
				)}
				description={langService.getTranslationByPath(
					'landing',
					'expensiveDragons',
					'description'
				)}
				searchParams={dragonListParamsToUrlParams({
					page: 1,
					from: 0,
					limit: dragonsLimit,
					status: [EDragonStatus.Selling],
					sortBy: EDragonSort.PRICE,
					sortDirection: ESortDirection.DESC,
				})}
				listController={controller.home.expensiveDragonListController}
			/>
		</SectionAuthWrapper>
	);
});
