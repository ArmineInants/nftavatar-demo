import React, { useRef } from 'react';

import { controller } from 'controllers/RootController';
import { Modal } from 'components/common/modal/Modal';
import style from 'components/modals/reportUser/ModalReportUser.module.scss';
import cx from 'classnames';
import { TextArea } from 'components/common/inputs/TextArea/TextArea';
import { observer } from 'mobx-react-lite';
import { langService } from 'services/LangService';
import { Button } from 'components/common/buttons/Button/Button';
import { addPaddingForKeyboard, removePaddingForKeyboard } from 'utils/responsive';
import { EWrapperStatus } from 'enum/wrapperStatus';

export const ModalDragonReport: React.FC = observer(() => {
	const modalContentNode = useRef<HTMLDivElement>(null);

	const { dragonPage } = controller;

	if (!dragonPage) {
		return null;
	}

	const { isOpenedReportDragonModal, closeReportModal, reportDragon } = dragonPage;
	const { setTextFieldValue, textFieldValue, isValidForm, validate, reset } =
		dragonPage.reportForm;

	return (
		<Modal
			header={{
				type: 'text',
				content: langService.getTranslationByPath('dragon', 'report', 'title'),
			}}
			isOpened={isOpenedReportDragonModal}
			onCancel={() => {
				closeReportModal();
				reset();
			}}
			contentClassNames={[style.modalContent]}
			maxWidth={'464px'}
			showCancelButton={false}
			showSubmitButton={false}
			isRemovedBottomPadding
		>
			<div ref={modalContentNode} className={style.ModalReportUser}>
				<p
					className={cx(
						'body-medium-font',
						'moon-font-color',
						style.ModalReportUserDescription
					)}
				>
					{langService.getTranslationByPath('dragon', 'report', 'reportDescription')}
				</p>
				<TextArea
					onInput={(e: React.ChangeEvent<HTMLInputElement>) =>
						setTextFieldValue(e.target.value)
					}
					onFocus={() =>
						addPaddingForKeyboard(modalContentNode.current, {
							isMinKeyboard: true,
							isSet100Height: true,
						})
					}
					onBlur={() => removePaddingForKeyboard(modalContentNode.current)}
					value={textFieldValue}
					inputLabel={{
						name: langService.getTranslationByPath('report', 'reportLabel'),
						isRequired: false,
					}}
					charLimit={{
						maxChars: 500,
						onExceed: (value: string) => setTextFieldValue(value.slice(0, 500)),
					}}
					status={!isValidForm ? EWrapperStatus.Error : EWrapperStatus.Default}
					placeholder={langService.getTranslationByPath('report', 'reportPlaceholder')}
					rows={5}
					autoFocus
					fullWidth
				/>
				<div className={style.buttons}>
					<Button
						onClick={() => {
							closeReportModal();
							reset();
						}}
						size="medium"
						fontSize="small"
						buttonType="default"
					>
						{langService.getTranslationByPath('common', 'cancel')}
					</Button>
					<Button
						classNames={[style.buttons__submit]}
						onClick={() => {
							validate();
							reportDragon();
						}}
						size="medium"
						fontSize="small"
						buttonType="void"
						disabled={!isValidForm}
					>
						{langService.getTranslationByPath('common', 'submitReport')}
					</Button>
				</div>
			</div>
		</Modal>
	);
});
