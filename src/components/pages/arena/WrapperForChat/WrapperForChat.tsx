import React from 'react';
import { Chat } from 'components/pages/arena/chat/Chat';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

export const WrapperForChat: React.FC = ({ children }) => {
	return (
		<>
			{children}
			<ConstrainedBox>
				<Chat isFixed />
			</ConstrainedBox>
		</>
	);
};
