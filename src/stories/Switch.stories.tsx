import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Switch } from '../components/common/inputs/Switch/Switch';

export default {
	title: 'Common/Switch',
	component: Switch,
} as ComponentMeta<typeof Switch>;

const Template: ComponentStory<typeof Switch> = (args) => <Switch {...args} />;

export const Default = Template.bind({});
Default.args = {
	defaultChecked: true,
};

export const Disabled = Template.bind({});
Disabled.args = {
	disabled: true,
};
