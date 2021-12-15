import React, { useState } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';

import { Modal } from 'components/common/modal/Modal';
import { DragonListCard } from 'components/dragon/DragonListCard/DragonListCard';
import { Button } from 'components/common/buttons/Button/Button';

import { EDragonSmartListTheme } from 'enum/dragonList';

import styles from 'components/modals/dragonsBattle/ModalDragonsBattle.module.scss';

import battleSvg from 'static/images/BattleSwords.svg';

import { langService } from 'services/LangService';
import { Dragon } from 'models/dragon/Dragon';

export const ModalDragonsBattle: React.FC = observer(() => {
	const [isFirstWinner, setIsFirstWinner] = useState(false);
	const [isSecondWinner, setIsSecondWinner] = useState(false);

	const { pickedBattle, isOpenedBattleModal, closeBattleModal } =
		controller.battleRequests.battleModal;

	const renderDragonInfo = (dragon: Dragon, isWinner: boolean, isReverse?: boolean) => (
		<div className={cx(styles[`battle__info`], isReverse && styles[`battle__info--reverse`])}>
			<div className={styles[`battle__info-card`]}>
				<DragonListCard theme={EDragonSmartListTheme.FULL} dragon={dragon} />
			</div>
			<div>
				{(isFirstWinner || isSecondWinner) && (
					<h5
						className={cx(
							styles[`battle__info-status`],
							'body-semi-large-font',
							isWinner ? 'party-font-color' : 'love-font-color'
						)}
					>
						{isWinner ? 'Winner [test]' : 'Loser [test]'}
					</h5>
				)}
				<ul className={cx('body-medium-font', 'primary-font-color')}>
					{dragon.owner && <li>Owner nickname [test]: {dragon.owner.nickname}</li>}
					{dragon.owner && <li>Owner wallet ID [test]: {dragon.owner.id}</li>}
					<li>
						Count of battles [test]: {dragon.battleAmount || 0} (Win [test]:{' '}
						{dragon.battleWinsAmount || 0}, Lose [test]:{' '}
						{dragon.battleAmount - dragon.battleWinsAmount || 0})
					</li>
				</ul>
			</div>
		</div>
	);

	const handleModalClose = (): void => {
		closeBattleModal();
		setIsFirstWinner(false);
		setIsSecondWinner(false);
	};

	return (
		<Modal
			maxWidth="600px"
			header={{
				type: 'text',
				content: 'Battle [test]',
				mobileTitle: 'Battle [test]',
			}}
			isOpened={isOpenedBattleModal}
			onCancel={handleModalClose}
			showSubmitButton={false}
			showCancelButton={false}
		>
			{pickedBattle && (
				<div className={styles['battle']}>
					<h4 className={cx('headline-semi-micro-font', 'primary-font-color')}>
						Battle ID: {pickedBattle.fightId}
					</h4>
					{(isFirstWinner || isSecondWinner) && (
						<h6 className={cx('body-medium-font', 'primary-font-color')}>
							<br />
							Fight value:{' '}
							{isFirstWinner
								? pickedBattle.dragons.attacker.price
								: pickedBattle.dragons.defender.price}
						</h6>
					)}
					<div className={styles[`battle__content`]}>
						{renderDragonInfo(pickedBattle.dragons.attacker, isFirstWinner)}
						<div className={styles[`battle__image`]}>
							<img src={battleSvg} alt="" />
						</div>
						{renderDragonInfo(pickedBattle.dragons.defender, isSecondWinner, true)}
					</div>
					{!(isFirstWinner || isSecondWinner) && (
						<div className={styles[`battle__temp-buttons`]}>
							<Button buttonType="mars" onClick={() => setIsFirstWinner(true)}>
								Set winner 1 dragon [test]
							</Button>
							<Button buttonType="mars" onClick={() => setIsSecondWinner(true)}>
								Set winner 2 dragon [test]
							</Button>
						</div>
					)}
					{(isFirstWinner || isSecondWinner) && (
						<Button buttonType="void" size="medium" onClick={handleModalClose}>
							{langService.getTranslationByPath('common', 'close')}
						</Button>
					)}
				</div>
			)}
		</Modal>
	);
});
