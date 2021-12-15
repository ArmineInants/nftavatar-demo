import { ComponentMeta, ComponentStory } from '@storybook/react';

import { TextArea } from '../components/common/inputs/TextArea/TextArea';
import { EWrapperStatus } from '../enum/wrapperStatus';

export default {
	title: 'Common/TextArea',
	component: TextArea,
} as ComponentMeta<typeof TextArea>;

const Template: ComponentStory<typeof TextArea> = (args) => <TextArea {...args} />;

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
