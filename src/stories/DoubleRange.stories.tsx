import { ComponentMeta, ComponentStory } from '@storybook/react';

import { DoubleRange } from '../components/common/inputs/DoubleRange/DoubleRange';

export default {
	title: 'Common/DoubleRange',
	component: DoubleRange,
} as ComponentMeta<typeof DoubleRange>;

const Template: ComponentStory<typeof DoubleRange> = (args) => (
	<div style={{ width: 300 }}>
		<DoubleRange {...args} />
	</div>
);

export const Default = Template.bind({});
Default.args = {
	range: { min: 0, max: 100 },
};

export const WithStep = Template.bind({});
WithStep.args = {
	step: 10,
	range: { min: -70, max: 120, defaultMin: -20, defaultMax: 100 },
};
