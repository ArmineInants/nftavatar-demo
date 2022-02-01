import { observer } from 'mobx-react-lite';
import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';
import { testController } from 'controllers/TestController';

export const TestPage = observer(() => {
	return (
		<ConstrainedBox>
			<pre> {JSON.stringify(testController.transactionResult, null, 4)}</pre>
			<div>{testController.exampleTransactionState}</div>
			<button onClick={() => testController.runTestBattle('444', '666')}>
				Запустить моковый бой [test]
			</button>
			<button onClick={testController.runNovatarPickExample}>Выбор дракона [test]</button>
		</ConstrainedBox>
	);
});
