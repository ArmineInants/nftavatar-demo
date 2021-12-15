import { ComponentMeta, ComponentStory } from '@storybook/react';

import { SearchLine } from '../components/common/inputs/SearchLine/SearchLine';

export default {
	title: 'Common/SearchLine',
	component: SearchLine,
} as ComponentMeta<typeof SearchLine>;

const Template: ComponentStory<typeof SearchLine> = (args) => <SearchLine {...args} />;

export const Default = Template.bind({});
Default.args = {};
