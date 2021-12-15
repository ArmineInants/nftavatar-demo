import { ComponentMeta, ComponentStory } from '@storybook/react';
import { UserIcon } from 'components/common/icons/UserIcon';

import { TextField } from '../components/common/inputs/TextField/TextField';
import { EWrapperStatus } from '../enum/wrapperStatus';

export default {
	title: 'Common/TextField',
	component: TextField,
} as ComponentMeta<typeof TextField>;

const Template: ComponentStory<typeof TextField> = (args) => <TextField {...args} />;

export const Default = Template.bind({});
Default.args = {};

export const Disabled = Template.bind({});
Disabled.args = {
	disabled: true,
};

export const WithText = Template.bind({});
WithText.args = {
	defaultValue: 'Some text',
};

export const Error = Template.bind({});
Error.args = {
	status: EWrapperStatus.Error,
};

export const HelpText = Template.bind({});
HelpText.args = {
	helpText: 'Some help text',
};

export const Label = Template.bind({});
Label.args = {
	inputLabel: {
		name: 'Label',
		isRequired: true,
	},
};

export const withIcon = Template.bind({});
withIcon.args = {
	icon: {
		component: <UserIcon />,
		side: 'left',
	},
};
