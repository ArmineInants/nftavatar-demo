import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Modal } from '../components/common/modal/Modal';

export default {
	title: 'Common/Modal',
	component: Modal,
} as ComponentMeta<typeof Modal>;

const Template: ComponentStory<typeof Modal> = (args) => <Modal {...args} />;

export const Default = Template.bind({});
Default.args = {
	isOpened: true,
	onCancel: () => {
		console.info(1);
	},
	header: {
		type: 'text',
		content: 'Title',
	},
};

export const WithContent = Template.bind({});
WithContent.args = {
	isOpened: true,
	onCancel: () => {
		console.info(1);
	},
	header: {
		type: 'text',
		content: 'Title',
	},
	children: (
		<p>
			Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, possimus facere?
			Qui, aliquid reprehenderit! Harum, accusantium repudiandae. Impedit, veniam veritatis.
		</p>
	),
};
