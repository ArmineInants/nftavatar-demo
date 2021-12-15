import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Pagination } from '../components/common/Pagination/Pagination';

export default {
	title: 'Common/Pagination',
	component: Pagination,
} as ComponentMeta<typeof Pagination>;

const Template: ComponentStory<typeof Pagination> = (args) => <Pagination {...args} />;

export const Default = Template.bind({});
Default.args = {
	pageCount: 6,
	currentPage: 2,
	onPageChange: () => {
		return null;
	},
};
