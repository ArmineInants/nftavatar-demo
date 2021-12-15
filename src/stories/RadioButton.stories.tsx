import { ComponentMeta, ComponentStory } from '@storybook/react';

import { RadioButton } from '../components/common/inputs/RadioButton/RadioButton';

export default {
	title: 'Common/RadioButton',
	component: RadioButton,
} as ComponentMeta<typeof RadioButton>;

const Template: ComponentStory<typeof RadioButton> = (args) => (
	<>
		<RadioButton defaultChecked name="1" {...args} />
		<RadioButton name="1" {...args} />
		<RadioButton name="1" {...args} />
	</>
);

export const Default = Template.bind({});
Default.args = {};
