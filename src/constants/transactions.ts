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
import NovatarReservation from 'static/icons/Transactions/NovatarReservation.svg';

export const transactionIcons = {
	sendGift: Present,
	receiveGift: Present,
	sellNovatar: Ticket,
	withdrawNovatarFromSale: TicketWithError,
	buyNovatar: Ticket,
	buyNovatarFromPlatform: Ticket,
	successfulNovatarSale: Ticket,
	transferredBalanceFromSiring: Transaction,
	putNovatarInArena: Sword,
	withdrawNovatarFromArena: SwordWithError,
	winArena: Cup,
	loseArena: Bones,
	siringNovatar: Lock,
	withdrawNovatarFromSiring: LockWithError,
	siringWithOthersNovatar: Lock,
	siringWithMyNovatar: Lock,
	siringOwnNovatars: Lock,
	novatarPresold: NovatarReservation,
	novatarBought: Ticket,
	openNovatar: NovatarReservation,
};
