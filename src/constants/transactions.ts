import Bones from 'static/icons/Transactions/Bones.svg';
import Cup from 'static/icons/Transactions/Cup.svg';
import Lock from 'static/icons/Transactions/Lock.svg';
import LockWithError from 'static/icons/Transactions/LockWithError.svg';
import Present from 'static/icons/Transactions/Present.svg';
import Sword from 'static/icons/Transactions/Sword.svg';
import SwordWithError from 'static/icons/Transactions/SwordWithError.svg';
import Ticket from 'static/icons/Transactions/Ticket.svg';
import TicketWithError from 'static/icons/Transactions/TicketWithError.svg';
import Transaction from 'static/icons/Transactions/Transaction.svg';
import EggReservation from 'static/icons/Transactions/EggReservation.svg';

export const transactionIcons = {
	sendGift: Present,
	receiveGift: Present,
	sellDragon: Ticket,
	withdrawDragonFromSale: TicketWithError,
	buyDragon: Ticket,
	buyDragonFromPlatform: Ticket,
	successfulDragonSale: Ticket,
	transferredBalanceFromSiring: Transaction,
	putDragonInArena: Sword,
	withdrawDragonFromArena: SwordWithError,
	winArena: Cup,
	loseArena: Bones,
	siringDragon: Lock,
	withdrawDragonFromSiring: LockWithError,
	siringWithOthersDragon: Lock,
	siringWithMyDragon: Lock,
	siringOwnDragons: Lock,
	eggPresold: EggReservation,
	eggBought: Ticket,
	openEgg: EggReservation,
};
