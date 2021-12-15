import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ComboBox } from '../components/common/inputs/ComboBox/ComboBox';
import { Item } from '../components/common/inputs/ComboBox/Item';

export default {
	title: 'Common/ComboBox',
	component: ComboBox,
	decorators: [
		(Story) => (
			<div style={{ width: 300 }}>
				<Story />
			</div>
		),
	],
} as ComponentMeta<typeof ComboBox>;

const Template: ComponentStory<typeof ComboBox> = (args) => <ComboBox {...args} />;

export const Default = Template.bind({});
Default.args = {
	children: [
		<Item value={1}>1</Item>,
		<Item value={2}>2</Item>,
		<Item value={3}>3</Item>,
		<Item value={4}>4</Item>,
	],
	defaultValue: 1,
};
