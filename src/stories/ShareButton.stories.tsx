import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ESocial, ShareButton } from '../components/common/buttons/ShareButton/ShareButton';

export default {
	title: 'Common/ShareButton',
	component: ShareButton,
	argTypes: {
		onClick: { action: 'clicked' },
	},
} as ComponentMeta<typeof ShareButton>;

const Template: ComponentStory<typeof ShareButton> = (args) => <ShareButton {...args} />;

export const Reddit = Template.bind({});
Reddit.args = {
	type: ESocial.REDDIT,
};

export const Twitter = Template.bind({});
Twitter.args = {
	type: ESocial.TWITTER,
};
