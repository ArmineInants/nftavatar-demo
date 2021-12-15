import React from 'react';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { ComboBox } from 'components/common/inputs/ComboBox/ComboBox';
import { Button } from 'components/common/buttons/Button/Button';
// import { TextArea } from 'components/common/inputs/TextArea/TextArea';
import { Tooltip } from 'components/common/Tooltip/Tooltip';
import { RadioButton } from 'components/common/inputs/RadioButton/RadioButton';
import { Item } from 'components/common/inputs/ComboBox/Item';
import { Checkbox } from 'components/common/inputs/Checkbox/Checkbox';
import { TextField } from 'components/common/inputs/TextField/TextField';
import { Switch } from 'components/common/inputs/Switch/Switch';
import { UserIcon } from 'components/common/icons/UserIcon';
import { EWrapperStatus } from 'enum/wrapperStatus';
import { ETooltipType } from 'enum/tooltipType';
import { HeartIconEmpty } from 'components/common/icons/HeartIcon';
import { Dropdown } from 'components/common/Dropdown/Dropdown';
import { BackArrow } from 'components/common/icons/BackArrow';
// import { DoubleRange } from 'components/common/inputs/DoubleRange/DoubleRange';
import { Breadcrumbs } from 'components/common/Breadcrumbs/Breadcrumbs';
import { Counter } from 'components/common/inputs/Counter/Counter';
import { ThreeLinesIcon } from 'components/common/icons/ThreeLinesIcon';
import { SearchLine } from 'components/common/inputs/SearchLine/SearchLine';

export const ComponentsPage: React.FC = () => {
	return (
		<ConstrainedBox>
			<div
				style={{
					display: 'grid',
					gridTemplateColumns: '1fr 1fr 1fr',
					gridGap: 20,
					padding: 20,
				}}
			>
				<div>
					<Button
						elevation={false}
						size="large"
						icon={{
							component: <HeartIconEmpty />,
							gap: 8,
							side: 'right',
						}}
					>
						Connect MetaMask
					</Button>
					<br />
					<br />
					<Button
						icon={{
							component: <HeartIconEmpty />,
							gap: 12,
							side: 'left',
						}}
						elevation={false}
						disabled
						isLoading
					>
						elevation
					</Button>
					<br />
					<br />
					<Button
						size="small"
						icon={{
							component: <BackArrow />,
							gap: 0,
							side: 'left',
						}}
					/>
					<br />
					<br />
					<Button size="small" icon elevation fullWidth>
						Button Title
					</Button>
					<br />
					<br />
					<Button disabled elevation fullWidth>
						Button Title
					</Button>
				</div>
				<div>
					<Button
						buttonType="void"
						fontSize="large"
						icon={{
							component: <HeartIconEmpty />,
							gap: 16,
							side: 'right',
						}}
						elevation
					>
						elevation
					</Button>
					<br />
					<br />
					<Button
						buttonType="void"
						size="large"
						fontSize="large"
						icon
						elevation
						isLoading
					>
						Button Title
					</Button>
					<br />
					<br />
					<Button buttonType="void" disabled elevation isLoading>
						Button Title
					</Button>
					<br />
					<br />
					<Button buttonType="void" disabled elevation icon>
						Button Title
					</Button>
				</div>
				<div>
					<Button to="/cabinet" elevation fullWidth>
						Link
					</Button>
					<br />
					<br />
					<Button icon>Button Title</Button>
					<br />
					<br />
					<Button disabled>Button Title</Button>
					<br />
					<br />
					<Button disabled icon>
						Button Title
					</Button>
				</div>
				<div>
					<Button buttonType="mars" elevation fullWidth>
						Button Title
					</Button>
					<br />
					<br />
					<Button buttonType="mars" size="medium" icon fullWidth>
						Button Title
					</Button>
					<br />
					<br />
					<Button buttonType="mars" size="large" disabled fullWidth>
						Button Title
					</Button>
					<br />
					<br />
					<Button buttonType="mars" disabled icon fullWidth>
						Button Title
					</Button>
				</div>
				<div>
					<RadioButton value="1" name="test">
						Some text 1
					</RadioButton>
					<br />
					<br />
					<RadioButton defaultChecked value="2" name="test">
						Some text 2
					</RadioButton>
					<br />
					<br />
					<RadioButton disabled value="3" name="test2">
						Some text 3
					</RadioButton>
					<br />
					<br />
					<RadioButton defaultChecked disabled value="4" name="test2">
						Some text 4
					</RadioButton>
					<br />
					<br />
					<br />
					<Switch defaultChecked />
					<br />
					<br />
					<br />
					<Switch />
					<br />
					<br />
					<br />
					<Switch disabled />
					<br />
					<br />
					<br />
					<Switch defaultChecked disabled />
					<br />
					<br />
					<br />
				</div>
				<div>
					<Checkbox>Some text 1</Checkbox>
					<br />
					<br />
					<Checkbox defaultChecked>Some text 2</Checkbox>
					<br />
					<br />
					<Checkbox disabled>Some text 3</Checkbox>
					<br />
					<br />
					<Checkbox defaultChecked disabled>
						Some text 4
					</Checkbox>
					<br />
					<br />
				</div>
				<div>
					<TextField
						label="Label label label"
						defaultValue="Some text"
						fullWidth
						inputLabel={{
							name: 'Label',
							isRequired: true,
						}}
					/>
					<br />
					<br />
					<TextField
						label="Label"
						placeholder="placeholder text"
						fullWidth
						inputLabel={{
							name: 'Label',
							isRequired: false,
						}}
					/>
					<br />
					<br />
					<TextField
						inputLabel={{
							name: 'Label',
							isRequired: true,
						}}
						disabled
						fullWidth
					/>
					<br />
					<br />
					<TextField defaultValue="Some text" disabled fullWidth />
					<br />
					<br />
				</div>
				<div>
					<TextField
						type="password"
						helpText="help text"
						defaultValue="Some text"
						fullWidth
					/>
					<br />
					<br />
					<TextField
						placeholder="placeholder text 1"
						status={EWrapperStatus.Error}
						helpText="help text"
						fullWidth
					/>
					<br />
					<br />
					<TextField
						placeholder="placeholder text 2"
						status={EWrapperStatus.Default}
						helpText="help text"
						fullWidth
					/>
					<br />
					<br />
				</div>
				<div>
					{/* <TextArea
						inputLabel={{
							name: 'Label',
							isRequired: true,
						}}
						fullWidth
						defaultValue="Some text in textarea"
					/>
					<br />
					<br />
					<TextArea
						inputLabel={{
							name: 'Label',
							isRequired: true,
						}}
						placeholder="Placeholder"
					/>
					<br />
					<br />
					<TextArea
						inputLabel={{
							name: 'Label',
							isRequired: false,
						}}
						defaultValue="Some text in textarea"
						rows={5}
						status={EWrapperStatus.Error}
						helpText="help text"
						fullWidth
					/> */}
					<br />
					<br />
				</div>
				<div>
					{/* <TextArea
						rows={3}
						status={EWrapperStatus.Error}
						helpText="help text"
						placeholder="Placeholder"
					/>
					<br />
					<br />
					<TextArea rows={3} disabled />
					<br />
					<br /> */}
				</div>
				<div>
					<Tooltip label="Jun 27, 2021" text="+0.0001 ETH" />
					<br />
					<br />
					<Tooltip
						tooltipType={ETooltipType.Warning}
						label="Some label"
						text="Some text"
					/>
					<br />
					<br />
					<Tooltip
						tooltipType={ETooltipType.Error}
						label="Some label Some label Some label"
						text="Some text"
					/>
					<br />
					<br />
					<Tooltip tooltipType={ETooltipType.Error} text="Some text" />
					<br />
					<br />
				</div>
				<div>
					<TextField
						type="password"
						helpText="help text"
						defaultValue="Some text"
						fullWidth
						tooltip={{
							label: 'Label',
							text: 'some text',
						}}
					/>
					<br />
					<br />
					<TextField
						placeholder="placeholder text 1"
						status={EWrapperStatus.Default}
						helpText="help text"
						fullWidth
						tooltip={{
							tooltipType: ETooltipType.Warning,
							text: 'Some text',
						}}
					/>
					<br />
					<br />
					<TextField
						placeholder="placeholder text 2"
						status={EWrapperStatus.Error}
						helpText="help text"
						fullWidth
						tooltip={{
							tooltipType: ETooltipType.Error,
							label: 'Label',
							text: 'Some text some text some text',
							anglePosition: { side: 'bottom' },
						}}
					/>
					<br />
					<br />
				</div>
				<div>
					<TextField
						defaultValue="Some text AAAAAAAAAAAAAAAAa"
						fullWidth
						tooltip={{
							tooltipType: ETooltipType.Common,
							label: 'Label',
							text: 'some text',
							anglePosition: { side: 'bottom' },
						}}
						onIconClick={(e: any) => console.info(e.target)}
						icon={{ component: <UserIcon />, side: 'left' }}
					/>
					<br />
					<br />
					<br />
					<br />
					<TextField
						defaultValue="Some text YYYYYYYYYYYYYYYYYYYYYY"
						fullWidth
						tooltip={{
							tooltipType: ETooltipType.Common,
							label: 'Label',
							text: 'some text',
							anglePosition: { side: 'bottom' },
						}}
						icon={{ component: <UserIcon />, side: 'right' }}
					/>
					<br />
					<br />
					<br />
					<br />
					<TextField
						placeholder="placeholder text 2"
						status={EWrapperStatus.Error}
						fullWidth
						tooltip={{
							tooltipType: ETooltipType.Error,
							label: 'Label',
							text: 'Some text some text some text',
							anglePosition: { side: 'bottom' },
						}}
					/>
					<br />
					<br />
				</div>
				<div>
					{/* <TextArea
						tooltip={{
							tooltipType: ETooltipType.Error,
							label: 'Label',
							text: 'Some text some text some text',
							anglePosition: { side: 'bottom' },
						}}
						rows={3}
						status={EWrapperStatus.Error}
						helpText="help text"
						placeholder="Placeholder"
						fullWidth
					/>
					<br />
					<br />
					<TextArea
						tooltip={{
							tooltipType: ETooltipType.Warning,
							label: 'Label',
							text: 'Some text some text some text',
							anglePosition: { side: 'bottom' },
						}}
						rows={3}
						disabled
					/>
					<br />
					<br /> */}
				</div>
				<div>
					<ComboBox defaultValue={1} onChangeCallback={(value) => console.info(value)}>
						<Item value={1}>One</Item>
						<Item value={2}>Two</Item>
						<Item value={3}>Three</Item>
					</ComboBox>
					<br />
					<br />
					<ComboBox defaultValue={1} onChangeCallback={(value) => console.info(value)}>
						<Item value={1}>
							<div>
								<h3>ABC</h3>
								<p>Text (value=1)</p>
							</div>
						</Item>
						<Item value={2}>
							<div>
								<h3>ABC</h3>
								<p>Text (value=2)</p>
							</div>
						</Item>
					</ComboBox>
					<br />
					<br />
					<Dropdown textFieldValue="field123" dropdownWidth="100%">
						<h4>abc</h4>
						<span>span</span>
					</Dropdown>
					<br />
					<br />
					<Dropdown textFieldValue="field">
						<TextField defaultValue="some text" />
						<br />
						<Button buttonType="void" size="small" elevation>
							Send
						</Button>
					</Dropdown>
					<br />
					<br />
					<Dropdown textFieldValue="field" dropSide="left">
						<TextField defaultValue="some text" />
						<br />
						<Button buttonType="void" size="small" elevation>
							Send
						</Button>
					</Dropdown>
				</div>
				<div></div>
				<div>
					<Breadcrumbs
						crumbs={[
							{ text: 'Main', link: '/' },
							{ text: 'My Dragons', link: '/cabinet/dragons' },
							{ text: 'Dark Furia' },
						]}
					/>
				</div>
				<div>
					<Counter disabled icon={<ThreeLinesIcon />} step={1} />
					<br />
					<br />
					<Counter icon={<UserIcon />} step={0.1} />
					<br />
					<br />
					<Counter value={'0.4'} step={0.01} />
					<br />
					<br />
					<Counter step={0.009} />
					<br />
					<br />
				</div>
				<div>
					<SearchLine />
				</div>
			</div>
		</ConstrainedBox>
	);
};
