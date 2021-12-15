import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Loader } from '../components/common/Loader/Loader';

export default {
	title: 'Common/Loader',
	component: Loader,
} as ComponentMeta<typeof Loader>;

const Template: ComponentStory<typeof Loader> = (args) => <Loader {...args} />;

export const Default = Template.bind({});
Default.args = {
	isActive: true,
};
