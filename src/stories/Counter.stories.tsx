import { ComponentMeta, ComponentStory } from '@storybook/react';
import { ThreeLinesIcon } from '../components/common/icons/ThreeLinesIcon';

import { Counter } from '../components/common/inputs/Counter/Counter';

export default {
	title: 'Common/Counter',
	component: Counter,
} as ComponentMeta<typeof Counter>;

const Template: ComponentStory<typeof Counter> = (args) => <Counter {...args} />;

export const Default = Template.bind({});
Default.args = {
	step: 1,
	icon: <ThreeLinesIcon />,
};

export const WithoutIcon = Template.bind({});
WithoutIcon.args = {
	step: 0.1,
};
