import React, { createRef } from 'react';
import { observer } from 'mobx-react-lite';
import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import { DragonSmartList } from 'components/lists/dragons/DragonSmartList';
import style from 'components/modals/dragonInventory/ModalDragonInventory.module.scss';
import { SwitchButton } from 'components/common/buttons/SwitchButton/SwitchButton';
import { langService } from 'services/LangService';

export const ModalDragonInventory: React.FC = observer(() => {
	const {
		isPickerOpened,
		closeInventory,
		dragonListController,
		dragonListAdditionalActions,
		modalOptions,
		switchSwitch,
	} = controller.dragonInventory;

	const buttonsRef = createRef<HTMLDivElement>();

	buttonsRef && buttonsRef.current?.scrollTo({ top: 0 });

	if (!dragonListController) return null;

	return (
		<Modal
			header={{
				type: 'text',
				content: modalOptions.title || '',
			}}
			isSubmitEnabled={true}
			isOpened={isPickerOpened}
			onCancel={closeInventory}
			maxWidth={'1100px'}
			classNames={[style.customModal]}
		>
			{modalOptions.description && (
				<span className={'body-medium-font moon-font-color'}>
					{modalOptions.description}
				</span>
			)}
			{modalOptions.switch && (
				<div className={style.buttonsWrapper}>
					<SwitchButton
						buttonClassName={style.switchButton}
						onClick={() => {
							switchSwitch('user');
						}}
						switchType={'user'}
						switchCondition={modalOptions.switch}
						title={langService.getTranslationByPath('common', 'myDragons')}
						size="small"
					/>
					<SwitchButton
						buttonClassName={style.switchButton}
						onClick={() => {
							switchSwitch('market');
						}}
						switchType={'market'}
						switchCondition={modalOptions.switch}
						title={langService.getTranslationByPath('pages', 'marketplace', 'title')}
						size="small"
					/>
				</div>
			)}
			<div className={style.dragonSmartListWrapper}>
				<DragonSmartList
					dragonListAdditionalActions={dragonListAdditionalActions}
					listController={dragonListController}
					isPaginationVisible={false}
					isShowSortLabelOnMobile={false}
					isSortAndGoalInRowOnMobile={true}
					isGoalVisible={modalOptions.isGoalVisible}
					isPriceVisible={modalOptions.isPriceVisible}
					isBirthdayVisible={modalOptions.isBirthdayVisible}
					isBattlesWonVisible={modalOptions.isBattlesWonVisible}
					onCardActionClick={dragonListController.onCardActionClick}
					onCardClick={dragonListController.onCardClick}
					dragonListType={modalOptions.dragonListType}
					isFightDragonSelect={modalOptions.isFightDragonSelect}
					disabledTypeList={modalOptions.disabledTypeList}
					dragonListWrapperClass={style.dragonSmartListInner}
					isBackdropLoaderVisible
				/>
			</div>
		</Modal>
	);
});
