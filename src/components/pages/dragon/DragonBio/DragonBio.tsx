import React, { ChangeEvent } from 'react';
import cx from 'classnames';
import { observer } from 'mobx-react-lite';

import { controller } from 'controllers/RootController';

import style from 'components/pages/dragon/DragonBio/DragonBio.module.scss';

import { EditIcon } from 'components/common/icons/EditButton';
import { TextArea } from 'components/common/inputs/TextArea/TextArea';
import { Button } from 'components/common/buttons/Button/Button';

import { OwnerContainer } from 'components/pages/dragon/DragonBio/OwnerContainer/OwnerContainer';
import { BirthDateContainer } from 'components/pages/dragon/DragonBio/BirthDateContainer/BirthDateContainer';

import { langService } from 'services/LangService';

import { Dragon as DragonModel } from 'models/dragon/Dragon';

interface IDragonBioProps extends Pick<DragonModel, 'biography' | 'birthDate' | 'owner'> {
	canUserManageDragon: boolean;
}

export const DragonBio: React.FC<IDragonBioProps> = observer((props) => {
	const { dragonPage } = controller;

	if (!dragonPage) {
		return null;
	}

	const { biography, birthDate, canUserManageDragon, owner } = props;

	const { draftBiography, changeDraftBiography, formValidationState } = dragonPage.form;
	const { setBiography, toggleBioShowInput, bioShowInput } = dragonPage;

	const onCancelBioChange = () => {
		toggleBioShowInput();
		changeDraftBiography(biography || '');
	};

	const onChangeBio = async () => {
		await setBiography();
		toggleBioShowInput();
	};

	return (
		<div className={style.dragonBio}>
			<div className={style.dragonBio__titleWrapper}>
				{canUserManageDragon ? (
					<div
						className={style.dragonBio__titleWrapper__title}
						style={{ cursor: 'pointer' }}
					>
						<h1
							className="headline-micro-font primary-font-color"
							onClick={toggleBioShowInput}
						>
							{langService.getTranslationByPath('dragon', 'bio')}
						</h1>
						{!bioShowInput && (
							<div
								className={style.dragonBio__titleWrapper__title__button}
								onClick={toggleBioShowInput}
							>
								<EditIcon />
							</div>
						)}
					</div>
				) : (
					<div className={style.dragonBio__titleWrapper__title}>
						<h1 className="headline-micro-font primary-font-color">
							{langService.getTranslationByPath('dragon', 'bio')}
						</h1>
					</div>
				)}
			</div>

			{bioShowInput ? (
				<div>
					<TextArea
						value={draftBiography}
						onChange={(e: ChangeEvent<HTMLInputElement>) => {
							e.preventDefault();
							changeDraftBiography(e.target.value);
						}}
						maxLength={500}
						style={{
							color: formValidationState.biography ? 'black' : 'red',
							resize: 'none',
							overflowY: 'hidden',
							height: 275,
							width: '100%',
						}}
						charLimit={{
							maxChars: 500,
							onExceed: (value: string) => changeDraftBiography(value.slice(0, 500)),
						}}
						autoFocus
						onFocus={(e) => {
							const val = e.target.value;
							e.target.value = '';
							e.target.value = val;
						}}
					/>
					<div className={style.dragonBio__changeBioControl}>
						<div className={style.dragonBio__changeBioControl__button}>
							<Button onClick={onChangeBio} buttonType={'void'} fullWidth>
								{langService.getTranslationByPath('common', 'save')}
							</Button>
						</div>
						<div className={style.dragonBio__changeBioControl__button}>
							<Button onClick={onCancelBioChange} fullWidth>
								{langService.getTranslationByPath('common', 'cancel')}
							</Button>
						</div>
					</div>
				</div>
			) : (
				<span className={cx('body-medium-font', style.dragonBio__bioText)}>
					{biography}
				</span>
			)}

			<div className={style.dragonBio__userAndBirthday}>
				{owner && <OwnerContainer owner={owner} />}
				<BirthDateContainer birthDate={birthDate} />
			</div>
		</div>
	);
});
