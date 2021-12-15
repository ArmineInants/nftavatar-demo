import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Button } from '../components/common/buttons/Button/Button';
import { Dropdown } from '../components/common/Dropdown/Dropdown';
import { TextField } from '../components/common/inputs/TextField/TextField';

export default {
	title: 'Common/Dropdown',
	component: Dropdown,
	argTypes: {},
} as ComponentMeta<typeof Dropdown>;

const Template: ComponentStory<typeof Dropdown> = (args) => (
	<div style={{ width: 500, margin: 'auto' }}>
		<Dropdown {...args} />
	</div>
);

export const RightSide = Template.bind({});
RightSide.args = {
	children: (
		<div>
			<TextField />
			<br />
			<Button buttonType="mars">Button</Button>
		</div>
	),
	textFieldValue: 'More',
};

export const LeftSide = Template.bind({});
LeftSide.args = {
	children: (
		<div>
			<TextField />
			<br />
			<Button buttonType="mars">Button</Button>
		</div>
	),
	textFieldValue: 'More',
	dropSide: 'left',
};
