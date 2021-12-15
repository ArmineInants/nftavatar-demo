import { ComponentMeta, ComponentStory } from '@storybook/react';
import { Checkbox } from '../components/common/inputs/Checkbox/Checkbox';

export default {
	title: 'Common/Checkbox',
	component: Checkbox,
} as ComponentMeta<typeof Checkbox>;

const Template: ComponentStory<typeof Checkbox> = (args) => <Checkbox {...args} />;

export const Default = Template.bind({});
Default.args = {
	children: 'some text 1',
};

export const Checked = Template.bind({});
Checked.args = {
	children: 'some text 2',
	defaultChecked: true,
};
