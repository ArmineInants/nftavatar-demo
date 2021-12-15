import React from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import style from 'components/pages/dragon/DragonName/DragonName.module.scss';

import { EditIcon } from 'components/common/icons/EditButton';

import { LikeShare } from 'components/pages/dragon/LikeShare/LikeShare';
import { ChangeNameInput } from 'components/pages/dragon/DragonName/ChangeNameInput/ChangeNameInput';

import { controller } from 'controllers/RootController';

import { Dragon as DragonModel } from 'models/dragon/Dragon';

interface IDragonNameProps
	extends Pick<DragonModel, 'name' | 'id' | 'likes' | 'isLiked' | 'setLike'> {
	canUserManageDragon: boolean;
	dragonNameClass?: string;
}

export const DragonName: React.FC<IDragonNameProps> = observer((props) => {
	const { dragonPage } = controller;

	if (!dragonPage) {
		return null;
	}

	const { name, id, setLike, likes, isLiked, canUserManageDragon, dragonNameClass } = props;
	const { draftName, changeDraftName, formValidationState } = dragonPage.form;
	const { setName, toggleNameShowInput, nameShowInput } = dragonPage;
	const { openShare } = controller.share;

	const onCancelNameChange = () => {
		toggleNameShowInput();
		changeDraftName(name || '');
	};

	const onChangeName = async () => {
		await setName();
		toggleNameShowInput();
	};

	return (
		<div className={style.nameWrapper}>
			<div className={style.nameEditButtonLikeShare}>
				{nameShowInput ? (
					<div className={style.nameContainer}>
						<ChangeNameInput
							value={draftName}
							onChange={(e) => changeDraftName(e.target.value)}
							onSave={onChangeName}
							onCancel={onCancelNameChange}
							error={!formValidationState.name}
						/>
					</div>
				) : canUserManageDragon ? (
					<div
						className={style.nameContainer}
						style={{ cursor: 'pointer' }}
						onClick={toggleNameShowInput}
					>
						<div
							className={cx(
								'headline-medium-font',
								'primary-font-color',
								dragonNameClass
							)}
						>
							{name}
						</div>
						<div className={style.editIcon}>
							<EditIcon />
						</div>
					</div>
				) : (
					<div className={style.nameContainer}>
						<div
							className={cx(
								'headline-medium-font',
								'primary-font-color',
								style.name,
								dragonNameClass
							)}
						>
							{name}
						</div>
					</div>
				)}
				<div className={style.likeShareContainer}>
					<LikeShare
						id={id}
						setLike={setLike}
						isLiked={isLiked}
						likes={likes}
						openShare={openShare}
					/>
				</div>
			</div>
			<div className={cx('body-medium-font', style.dragonId)}>#{id}</div>
		</div>
	);
});
