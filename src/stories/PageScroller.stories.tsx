import { ComponentMeta, ComponentStory } from '@storybook/react';

import { PageScroller } from '../components/common/PageScroller/PageScroller';

export default {
	title: 'Common/PageScroller',
	component: PageScroller,
} as ComponentMeta<typeof PageScroller>;

const Template: ComponentStory<typeof PageScroller> = (args) => <PageScroller {...args}><div>1</div><div>2</div><div>3</div><div>4</div></PageScroller>;

export const Default = Template.bind({});
Default.args = {
	className: '',
	scrollHeight: undefined,
};
