import React, { useRef, useState } from 'react';

import style from 'components/pages/dragon/DragonManagement/DragonManagement.module.scss';

import { Button } from 'components/common/buttons/Button/Button';
import { BreedIcon } from 'components/common/icons/BreedIcon';
import { SellIcon } from 'components/common/icons/SellIcon';
import { Dropdown } from 'components/common/Dropdown/Dropdown';
import { SearchIconBlack } from 'components/common/icons/SearchIcon';
import { GiftIcon } from 'components/common/icons/GiftIcon';

import { WindowHandler } from 'components/utils/WindowHandler/WindowHandler';

import { DragonPageController } from 'controllers/dragon/DragonPageController';

import { langService } from 'services/LangService';

import { EDragonType } from 'interfaces/Dragon';

import { EWindowEvent } from 'enum/windowEvents';
import { EDragonStatus } from 'enum/DragonStatus';

import { Dragon as DragonModel } from 'models/dragon/Dragon';

interface IDragonManagementProps
	extends Pick<DragonModel, 'status' | 'type'>,
		Pick<DragonPageController, 'putToSell' | 'putToSiring'> {
	findAPair: () => Promise<void>;
	giftDragon: () => void;
}

export const DragonManagement: React.FC<IDragonManagementProps> = (props) => {
	const { status, putToSell, putToSiring, findAPair, giftDragon, type } = props;
	const isFindAPairEnabled = status === EDragonStatus.None && type !== EDragonType.Legendary;
	const isGiftDragonEnabled = status === EDragonStatus.None;
	const isSiringEnabled = status === EDragonStatus.None && type !== EDragonType.Legendary;
	const isSellingEnabled = status === EDragonStatus.None;
	const dropdownRef = useRef(null);
	const [dropdownOpen, setDropdownOpen] = useState(false);

	const closeWhenClickAway = (e: MouseEvent) => {
		const nodesList = e.composedPath();

		if (!nodesList.find((node: any) => node === dropdownRef.current)) setDropdownOpen(false);
	};

	return (
		<div className={style.management}>
			{status === EDragonStatus.None && (
				<div className={style.sellButton} id={'dragon_page_sell_button'}>
					<Button
						onClick={putToSell}
						buttonType={'void'}
						size={'medium'}
						fullWidth
						disabled={!isSellingEnabled}
						icon={{
							component: <SellIcon />,
							gap: 6,
							side: 'left',
						}}
						fullHeight
					>
						{langService.getTranslationByPath('common', 'sell')}
					</Button>
				</div>
			)}
			{status === EDragonStatus.None && (
				<div className={style.breedButton} id={'dragon_page_breed_button'}>
					<Button
						onClick={putToSiring}
						size={'medium'}
						fullWidth
						disabled={!isSiringEnabled}
						icon={{
							component: <BreedIcon />,
							gap: 6,
							side: 'left',
						}}
						fullHeight
					>
						{langService.getTranslationByPath('common', 'breed')}
					</Button>
				</div>
			)}
			{status === EDragonStatus.None && (
				<div className={style.dropDown} id={'dragon_page_find_a_pair_button'}>
					<WindowHandler event={EWindowEvent.click} callback={closeWhenClickAway} />
					<div ref={dropdownRef}>
						<Dropdown
							textFieldValue={langService.getTranslationByPath('common', 'more')}
							dropSide={'left'}
							isOpened={dropdownOpen}
							onChangeOpenState={() => setDropdownOpen(!dropdownOpen)}
							childClassNames={style.dropDownChild}
						>
							<div className={style.dropDownContentWrapper}>
								<div
									onClick={() => {
										isFindAPairEnabled && findAPair();
										setDropdownOpen(false);
									}}
									className={style.dropDownContent}
									style={{
										color: !isFindAPairEnabled ? 'gray' : 'black',
									}}
								>
									<div className={style.iconWrapper}>
										<SearchIconBlack />
									</div>
									{langService.getTranslationByPath('dragon', 'findPair')}
								</div>
								<div
									className={style.dropDownContent}
									style={{
										color: !isGiftDragonEnabled ? 'gray' : 'black',
									}}
									onClick={() => {
										giftDragon();
										setDropdownOpen(false);
									}}
								>
									<div className={style.iconWrapper}>
										<GiftIcon />
									</div>
									{langService.getTranslationByPath('giftDragon', 'title')}
								</div>
							</div>
						</Dropdown>
					</div>
				</div>
			)}
		</div>
	);
};
