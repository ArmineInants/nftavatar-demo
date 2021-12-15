import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

// import { Button } from 'components/common/buttons/Button/Button';
import { EggStubCard } from 'components/egg/EggStubCard/EggStubCard';
// import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
// import { EDragonSmartListTheme } from 'enum/dragonList';
// import { controller } from 'controllers/RootController';
// import { ERoute } from 'enum/route';
import { EEggType } from 'interfaces/Egg';

import style from 'components/pages/main/MainPreSale/EggList/EggList.module.scss';

import { langService } from 'services/LangService';

export const EggList: React.FC = observer(() => {
	// const { eggListController } = controller.home;

	return (
		<section className={style.section}>
			<div className={style.box}>
				<div className={style.innerBox}>
					<div className={cx(style.purpleLight, 'hidden-mobile')} />
					<h1 className={cx(style.title, 'sky-font-color')}>
						{langService.getTranslationByPath(
							'preSale',
							'MainPage',
							'EggList',
							'title'
						)}
					</h1>

					<div className={style.eggList}>
						<div className={style.sliderList}>
							<div>
								<EggStubCard type={EEggType.Epic} />
							</div>
							<div>
								<EggStubCard type={EEggType.Legendary} />
							</div>
							<div>
								<EggStubCard type={EEggType.Random} />
							</div>
							<div>
								<EggStubCard type={EEggType.Rare} />
							</div>
						</div>
					</div>

					{/* <div className={style.eggList}>
					{eggListController && (
						<DragonSmartList
							theme={EDragonSmartListTheme.DARK_BG}
							listController={eggListController}
							onCardActionClick={eggListController.onActionClick}
							isFilterVisible={false}
							isLoadMoreVisible={false}
							isPaginationVisible={false}
							isSearchVisible={false}
							isSortVisible={false}
							isCounterVisible={false}
							dragonListWrapperClass={style.sliderList}
							// dragonListItemClass={style.sliderItem}
						/>
					)}
				</div> */}

					{/* временно убраны кнопки перехода в маркетплейс пока его нет */}
					{/*<div className={style.buttonWrapper}>*/}
					{/*	<div className="hidden-mobile">*/}
					{/*		<Button*/}
					{/*			to={ERoute.Marketplace}*/}
					{/*			fontSize="large"*/}
					{/*			size="large"*/}
					{/*			buttonType="void"*/}
					{/*			icon*/}
					{/*			fullWidth*/}
					{/*		>*/}
					{/*			All eggs*/}
					{/*		</Button>*/}
					{/*	</div>*/}
					{/*	<div className="show-mobile">*/}
					{/*		<Button*/}
					{/*			to={ERoute.Marketplace}*/}
					{/*			fontSize="small"*/}
					{/*			size="medium"*/}
					{/*			buttonType="default"*/}
					{/*			icon*/}
					{/*			fullWidth*/}
					{/*		>*/}
					{/*			Go to Market*/}
					{/*		</Button>*/}
					{/*	</div>*/}
					{/*</div>*/}
				</div>
			</div>
		</section>
	);
});
