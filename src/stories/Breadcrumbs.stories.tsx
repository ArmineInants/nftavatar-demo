import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Breadcrumbs } from '../components/common/Breadcrumbs/Breadcrumbs';

export default {
	title: 'Common/Breadcrumbs',
	component: Breadcrumbs,
} as ComponentMeta<typeof Breadcrumbs>;

const Template: ComponentStory<typeof Breadcrumbs> = (args) => (
	<>
		<span>
			Если передать link в объект массива crumbs, то элемент изменит цвет и станет ссылкой.{' '}
			<br />
			Здесь не могу это показать т.к. Link можно юзать только в Router
		</span>
		<Breadcrumbs {...args} />
	</>
);

export const Default = Template.bind({});
Default.args = {
	crumbs: [{ text: 'Main' }, { text: 'My Novatars' }, { text: 'Dark Furia' }],
};

export const Small = Template.bind({});
Small.args = {
	crumbs: [{ text: 'Main' }],
};
