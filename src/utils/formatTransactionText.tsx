import { Link } from 'react-router-dom';
import { getEntityUrl } from 'utils/url';
import { EEntityType } from 'enum/entity';
import { ITransactionCountParam, ITransactionParam } from 'interfaces/Transaction';
import { ANONYMOUS_USER_NAME } from 'constants/main';

const textSeparatorRegex = /{(\d+)}/g;
const isNumber = /^\d+$/;

export const formatTransactionText = (
	text: string,
	replace: (ITransactionParam | ITransactionCountParam)[]
): any[] => {
	let countOfMatches = 0;

	const textArray = text.split(textSeparatorRegex);

	return textArray.map((str) => {
		if (isNumber.test(str)) {
			countOfMatches += 1;
			if (!replace[countOfMatches - 1]) return null;
			const currentReplacement = replace[countOfMatches - 1] as ITransactionParam;
			// TODO: Типизировать хак по-хорошему на генериках
			if (!!(currentReplacement as any).count) {
				return (currentReplacement as any).count;
			}
			const entity = EEntityType[currentReplacement.type];

			if (!!currentReplacement.name) {
				return (
					<Link to={getEntityUrl(entity, currentReplacement.id)}>
						{currentReplacement.name || ANONYMOUS_USER_NAME}
					</Link>
				);
			} else {
				return ANONYMOUS_USER_NAME;
			}
		}
		return str;
	});
};
