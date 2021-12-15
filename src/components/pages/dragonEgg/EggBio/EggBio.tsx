import React, { ChangeEvent } from 'react';
import { Egg as EggModel } from 'models/egg/Egg';
import { controller } from 'controllers/RootController';
import style from 'components/pages/dragonEgg/EggBio/EggBio.module.scss';
import { langService } from 'services/LangService';
import { EditIcon } from 'components/common/icons/EditButton';
import { TextArea } from 'components/common/inputs/TextArea/TextArea';
import { Button } from 'components/common/buttons/Button/Button';
import cx from 'classnames';
import { OwnerContainer } from 'components/pages/dragon/DragonBio/OwnerContainer/OwnerContainer';
import { observer } from 'mobx-react-lite';

interface IEggBioProps extends Pick<EggModel, 'biography' | 'owner'> {
	canUserManageEgg: boolean;
}

export const EggBio: React.FC<IEggBioProps> = observer(({ biography, canUserManageEgg, owner }) => {
	const { eggPage } = controller;

	if (!eggPage) {
		return null;
	}

	const { draftBiography, changeDraftBiography, formValidationState } = eggPage.form;
	const { setBiography, toggleBioShowInput, bioShowInput } = eggPage;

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
				{canUserManageEgg ? (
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

			<div className={style.dragonBio__user}>{owner && <OwnerContainer owner={owner} />}</div>
		</div>
	);
});
