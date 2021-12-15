import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import styles from 'components/pages/main/MainAuth/Fighting/Fighting.module.scss';

import { GradientText } from 'components/common/GradientText/GradientText';
import { Button } from 'components/common/buttons/Button/Button';

import { SectionAuthWrapper } from 'components/pages/main/MainAuth/SectionAuthWrapper/SectionAuthWrapper';
import { BattlesList } from 'components/pages/arena/Battles/BattlesList/BattlesList';

import gradient1Svg from 'static/icons/MainPage/fighting-gradient-1.svg';
import gradient2Svg from 'static/icons/MainPage/fighting-gradient-2.svg';

import { ERoute } from 'enum/route';

import { langService } from 'services/LangService';

import { controller } from 'controllers/RootController';

export const Fighting: React.FC = observer(() => {
	const { currentBattles } = controller.arena.battlesList;

	return (
		<SectionAuthWrapper wrapperClass={styles['fighting__row']}>
			<div className={styles['fighting__content']}>
				<h3
					className={cx(
						styles['fighting__subtitle'],
						'headline-medium-font',
						'primary-font-color'
					)}
				>
					{langService.getTranslationReactNode(
						(path) => path('landing', 'fighting', 'header'),
						(t) =>
							t(
								<>
									<GradientText
										svg={gradient1Svg}
										svgClass={styles['fighting__svg']}
										wrapperClass="hidden-mobile"
										variant="secondary"
									>
										{langService.getTranslationByPath(
											'landing',
											'fighting',
											'headerInner'
										)}
									</GradientText>
									<GradientText
										svg={gradient2Svg}
										svgClass={styles['fighting__svg']}
										wrapperClass={styles['fighting__svg-wrapper']}
									>
										{langService.getTranslationByPath(
											'landing',
											'fighting',
											'headerInner'
										)}
									</GradientText>
								</>
							)
					)}
				</h3>
				<p
					className={cx(
						styles['fighting__desc'],
						'body-semi-large-font',
						'moon-font-color'
					)}
				>
					{langService.getTranslationByPath('landing', 'fighting', 'description')}
				</p>
				<div className={cx('hidden-tablet', styles['fighting__button'])}>
					<Button
						buttonType="void"
						size="large"
						fontSize="large"
						to={ERoute.Arena}
						icon
						elevation
						fullWidth
					>
						{langService.getTranslationByPath('common', 'goToArena')}
					</Button>
				</div>
			</div>
			<div className={styles['fighting__arenas']}>
				<div className={styles['fighting__list']}>
					<BattlesList isDisabledDesktopScroll />
				</div>
				{currentBattles.length > 0 && (
					<Button to={ERoute.Arena} elevation={false} fullWidth>
						{langService.getTranslationByPath('common', 'viewAll')}
					</Button>
				)}
			</div>
			<div className={cx('show-tablet', styles['fighting__button'])}>
				<Button
					buttonType="void"
					size="large"
					fontSize="large"
					to={ERoute.Arena}
					icon
					elevation
					fullWidth
				>
					{langService.getTranslationByPath('common', 'goToArena')}
				</Button>
			</div>
		</SectionAuthWrapper>
	);
});
