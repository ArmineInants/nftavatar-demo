import { ComponentMeta, ComponentStory } from '@storybook/react';

import { Tooltip } from '../components/common/Tooltip/Tooltip';
import { ETooltipType } from '../enum/tooltipType';

export default {
	title: 'Common/Tooltip',
	component: Tooltip,
} as ComponentMeta<typeof Tooltip>;

const Template: ComponentStory<typeof Tooltip> = (args) => <Tooltip {...args} />;

export const Common = Template.bind({});
Common.args = {
	tooltipType: ETooltipType.Common,
	label: 'label',
	text: 'text text text',
};

export const Warning = Template.bind({});
Warning.args = {
	tooltipType: ETooltipType.Warning,
	label: 'label label label',
	text: 'text',
};

export const Error = Template.bind({});
Error.args = {
	tooltipType: ETooltipType.Error,
	label: 'Some label',
};
