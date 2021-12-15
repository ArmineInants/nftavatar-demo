import { ComponentMeta, ComponentStory } from '@storybook/react';
import { BackArrow } from 'components/common/icons/BackArrow';

import { Button } from '../components/common/buttons/Button/Button';

export default {
	title: 'Common/Button',
	component: Button,
	argTypes: {
		onClick: { action: 'clicked' },
	},
} as ComponentMeta<typeof Button>;

const Template: ComponentStory<typeof Button> = (args) => <Button {...args} />;

export const Default = Template.bind({});
Default.args = {
	children: 'Some text',
	size: 'small',
};

export const Void = Template.bind({});
Void.args = {
	children: 'Some text',
	buttonType: 'void',
	size: 'small',
};

export const Mars = Template.bind({});
Mars.args = {
	children: 'Some text',
	buttonType: 'mars',
	size: 'small',
};

export const MediumDefault = Template.bind({});
MediumDefault.args = {
	children: 'Some text',
	size: 'medium',
	fontSize: 'large',
};

export const MediumVoid = Template.bind({});
MediumVoid.args = {
	children: 'Some text',
	buttonType: 'void',
	size: 'medium',
	fontSize: 'large',
	icon: true,
};

export const MediumMars = Template.bind({});
MediumMars.args = {
	children: 'Some text',
	buttonType: 'mars',
	size: 'medium',
	fontSize: 'large',
};

export const LargeDefault = Template.bind({});
LargeDefault.args = {
	children: 'Some text',
	size: 'large',
	fontSize: 'large',
};

export const LargeVoid = Template.bind({});
LargeVoid.args = {
	children: 'Some text',
	buttonType: 'void',
	size: 'large',
	fontSize: 'large',
	icon: true,
};

export const LargeMars = Template.bind({});
LargeMars.args = {
	children: 'Some text',
	buttonType: 'mars',
	size: 'large',
	fontSize: 'large',
};

export const OnlyIcon = Template.bind({});
OnlyIcon.args = {
	icon: {
		component: <BackArrow />,
		side: 'left',
		gap: 0,
	},
};

export const DefaultIcon = Template.bind({});
DefaultIcon.args = {
	children: 'Some text',
	icon: true,
};

export const CustomIconLeft = Template.bind({});
CustomIconLeft.args = {
	children: 'Some text',
	icon: {
		component: <BackArrow />,
		gap: 16,
		side: 'left',
	},
};

export const CustomIconRight = Template.bind({});
CustomIconRight.args = {
	children: 'Some text',
	icon: {
		component: <BackArrow />,
		gap: 16,
		side: 'right',
	},
};

export const Gap = Template.bind({});
Gap.args = {
	children: 'Some text',
	icon: {
		component: <BackArrow />,
		gap: 70,
		side: 'right',
	},
};

export const noElevation = Template.bind({});
noElevation.args = {
	children: 'Some text',
	size: 'large',
	fontSize: 'large',
	elevation: false,
};

export const fullWidth = Template.bind({});
fullWidth.args = {
	children: 'Some text',
	size: 'large',
	fontSize: 'large',
	fullWidth: true,
};

export const withLoader = Template.bind({});
withLoader.args = {
	children: 'Some text',
	size: 'medium',
	fontSize: 'small',
	isLoading: true,
};
