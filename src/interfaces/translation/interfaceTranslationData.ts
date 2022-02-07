import React from 'react';

export type ITranslationData = {
	['about']: {
		['header']: () => React.ReactNode;
		['postscript']: () => React.ReactNode;
		['text']: {
			['1']: () => React.ReactNode;
			['2']: () => React.ReactNode;
			['3']: () => React.ReactNode;
		};
		['weAreInSocial']: () => React.ReactNode;
	};
	['arena']: {
		['dragon']: {
			['putToArena']: {
				['confirmButton']: () => React.ReactNode;
				['title']: () => React.ReactNode;
				['userDragons']: {
					['addDragon']: () => React.ReactNode;
				};
			};
			['removeFromArena']: {
				['confirmButton']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
		['modal']: {
			['remove']: () => React.ReactNode;
		};
	};
	['auth']: {
		['coinbaseDescription']: () => React.ReactNode;
		['createAccount']: () => React.ReactNode;
		['createAccountDescription']: () => React.ReactNode;
		['createAccountDisclaimer']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
		['downloadChrome']: () => React.ReactNode;
		['downloadFirefox']: () => React.ReactNode;
		['getFromChromeStore']: () => React.ReactNode;
		['getFromFirefoxStore']: () => React.ReactNode;
		['installationDone']: () => React.ReactNode;
		['mathwalletDescription']: () => React.ReactNode;
		['metamaskDescription']: () => React.ReactNode;
		['onlyChromeOrFirefox']: () => React.ReactNode;
		['openWithCoinbase']: () => React.ReactNode;
		['playWithCoinbase']: () => React.ReactNode;
		['wannaPlay']: () => React.ReactNode;
		['wrongBrowser']: () => React.ReactNode;
	};
	['authorization']: {
		['chooseMethod']: () => React.ReactNode;
	};
	['battle']: {
		['result']: {
			['hisDragon']: () => React.ReactNode;
			['nameOfWinningDragon']: (param1: React.ReactNode) => React.ReactNode;
			['youWon']: () => React.ReactNode;
			['yourDragon']: () => React.ReactNode;
		};
	};
	['breed']: {
		['action']: () => React.ReactNode;
		['birthingFee']: () => React.ReactNode;
		['findBreedDragon']: {
			['description']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['title']: () => React.ReactNode;
		['transactionFee']: () => React.ReactNode;
		['willBeParents']: () => React.ReactNode;
	};
	['breeding']: {
		['error']: {
			['wrongDragons']: () => React.ReactNode;
		};
	};
	['chat']: {
		['authForWriteMessage']: () => React.ReactNode;
		['messagePlaceholder']: () => React.ReactNode;
		['noMessages']: () => React.ReactNode;
		['reloadPage']: () => React.ReactNode;
		['writeMessage']: () => React.ReactNode;
	};
	['common']: {
		['accept']: () => React.ReactNode;
		['addDragon']: () => React.ReactNode;
		['addDragons']: () => React.ReactNode;
		['and']: () => React.ReactNode;
		['anonymous']: () => React.ReactNode;
		['areYouSure']: () => React.ReactNode;
		['arena']: () => React.ReactNode;
		['askQuestion']: () => React.ReactNode;
		['authorization']: () => React.ReactNode;
		['back']: () => React.ReactNode;
		['breed']: () => React.ReactNode;
		['breedNow']: () => React.ReactNode;
		['buyWithEth']: () => React.ReactNode;
		['cancel']: () => React.ReactNode;
		['change']: () => React.ReactNode;
		['close']: () => React.ReactNode;
		['coinbase']: () => React.ReactNode;
		['confirm']: () => React.ReactNode;
		['connectWallet']: (param1: React.ReactNode) => React.ReactNode;
		['contactUs']: () => React.ReactNode;
		['continue']: () => React.ReactNode;
		['cookieConsent']: () => React.ReactNode;
		['copyLink']: () => React.ReactNode;
		['copyright']: (param1: React.ReactNode) => React.ReactNode;
		['days']: () => React.ReactNode;
		['dragonInfo']: () => React.ReactNode;
		['dragonPaper']: () => React.ReactNode;
		['estimatedDescription']: () => React.ReactNode;
		['estimatedTotal']: () => React.ReactNode;
		['fight']: () => React.ReactNode;
		['forSale']: () => React.ReactNode;
		['free']: () => React.ReactNode;
		['fullProfile']: () => React.ReactNode;
		['gasFee']: () => React.ReactNode;
		['goMarket']: () => React.ReactNode;
		['goToArena']: () => React.ReactNode;
		['hide']: () => React.ReactNode;
		['hours']: () => React.ReactNode;
		['join']: () => React.ReactNode;
		['legend']: () => React.ReactNode;
		['loadMore']: () => React.ReactNode;
		['logo']: () => React.ReactNode;
		['logout']: () => React.ReactNode;
		['mainEthereumNetwork']: () => React.ReactNode;
		['makeOffer']: () => React.ReactNode;
		['metamask']: () => React.ReactNode;
		['minutes']: () => React.ReactNode;
		['more']: () => React.ReactNode;
		['myDragons']: () => React.ReactNode;
		['next']: () => React.ReactNode;
		['noDragons']: () => React.ReactNode;
		['noWallet']: () => React.ReactNode;
		['ok']: () => React.ReactNode;
		['other']: () => React.ReactNode;
		['pending']: () => React.ReactNode;
		['press']: () => React.ReactNode;
		['prev']: () => React.ReactNode;
		['reject']: () => React.ReactNode;
		['reload']: () => React.ReactNode;
		['reset']: () => React.ReactNode;
		['save']: () => React.ReactNode;
		['saveChanges']: () => React.ReactNode;
		['search']: () => React.ReactNode;
		['seconds']: () => React.ReactNode;
		['select']: () => React.ReactNode;
		['sell']: () => React.ReactNode;
		['siring']: () => React.ReactNode;
		['smartContracts']: () => React.ReactNode;
		['startEarning']: () => React.ReactNode;
		['startNow']: () => React.ReactNode;
		['submit']: () => React.ReactNode;
		['submitReport']: () => React.ReactNode;
		['takeOut']: () => React.ReactNode;
		['total']: () => React.ReactNode;
		['totalEarned']: () => React.ReactNode;
		['viewAll']: () => React.ReactNode;
		['viewFight']: () => React.ReactNode;
		['viewMore']: () => React.ReactNode;
		['wallet']: () => React.ReactNode;
		['walletConnected']: () => React.ReactNode;
		['walletLocked']: () => React.ReactNode;
		['warning']: () => React.ReactNode;
		['yes']: () => React.ReactNode;
		['you']: () => React.ReactNode;
	};
	['dragon']: {
		['addedToArena']: () => React.ReactNode;
		['arena']: {
			['putConfirm']: () => React.ReactNode;
			['putDisclaimer']: () => React.ReactNode;
			['withdrawDisclaimer']: () => React.ReactNode;
		};
		['attribute']: {
			['1']: () => React.ReactNode;
			['2']: () => React.ReactNode;
			['3']: () => React.ReactNode;
			['4']: () => React.ReactNode;
			['5']: () => React.ReactNode;
			['6']: () => React.ReactNode;
			['7']: () => React.ReactNode;
			['8']: () => React.ReactNode;
			['9']: () => React.ReactNode;
			['10']: () => React.ReactNode;
			['11']: () => React.ReactNode;
			['12']: () => React.ReactNode;
			['13']: () => React.ReactNode;
			['14']: () => React.ReactNode;
			['15']: () => React.ReactNode;
			['16']: () => React.ReactNode;
			['17']: () => React.ReactNode;
			['18']: () => React.ReactNode;
			['19']: () => React.ReactNode;
			['20']: () => React.ReactNode;
			['21']: () => React.ReactNode;
			['22']: () => React.ReactNode;
			['23']: () => React.ReactNode;
			['24']: () => React.ReactNode;
			['25']: () => React.ReactNode;
		};
		['attributes']: () => React.ReactNode;
		['auctionIssue']: () => React.ReactNode;
		['auctionIssueDescription']: () => React.ReactNode;
		['bio']: () => React.ReactNode;
		['birthday']: () => React.ReactNode;
		['breakingDay']: () => React.ReactNode;
		['breed']: {
			['selectDragon']: () => React.ReactNode;
			['siblingsErrorDisclaimer']: () => React.ReactNode;
		};
		['breedNowPrice']: () => React.ReactNode;
		['breeds']: () => React.ReactNode;
		['buyNowPrice']: () => React.ReactNode;
		['cancelBreed']: () => React.ReactNode;
		['cancelSell']: () => React.ReactNode;
		['challengeOpponent']: () => React.ReactNode;
		['children']: () => React.ReactNode;
		['dragonChange']: {
			['description']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['dragonOpponentChange']: {
			['title']: () => React.ReactNode;
		};
		['dragonPick']: () => React.ReactNode;
		['fight']: {
			['selectDragon']: () => React.ReactNode;
			['selectMyDragon']: () => React.ReactNode;
			['selectMyFightersDescription']: () => React.ReactNode;
			['selectOpponenDescription']: () => React.ReactNode;
		};
		['findAPair']: {
			['description']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['findPair']: () => React.ReactNode;
		['firstborn']: () => React.ReactNode;
		['isInTheArena']: () => React.ReactNode;
		['name']: () => React.ReactNode;
		['parentType']: {
			['dame']: () => React.ReactNode;
			['father']: () => React.ReactNode;
			['mother']: () => React.ReactNode;
			['sire']: () => React.ReactNode;
		};
		['parents']: () => React.ReactNode;
		['priceEnded']: () => React.ReactNode;
		['priceStarted']: () => React.ReactNode;
		['report']: {
			['notLoggedInError']: () => React.ReactNode;
			['reportDescription']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['reportDragon']: () => React.ReactNode;
		['selectOpponent']: () => React.ReactNode;
		['sireHeader']: () => React.ReactNode;
		['timeLeft']: () => React.ReactNode;
		['type']: {
			['common']: () => React.ReactNode;
			['epic']: () => React.ReactNode;
			['legendary']: () => React.ReactNode;
			['rare']: () => React.ReactNode;
		};
		['willBePreggers']: () => React.ReactNode;
		['wins']: () => React.ReactNode;
	};
	['egg']: {
		['hatched']: () => React.ReactNode;
		['type']: {
			['common']: () => React.ReactNode;
			['epic']: () => React.ReactNode;
			['legendary']: () => React.ReactNode;
			['random']: () => React.ReactNode;
			['rare']: () => React.ReactNode;
		};
	};
	['eggPage']: {
		['breakEggButton']: () => React.ReactNode;
		['eggName']: () => React.ReactNode;
	};
	['error']: {
		['breed']: {
			['dragonLock']: () => React.ReactNode;
		};
	};
	['errors']: {
		['authForLikeDragon']: () => React.ReactNode;
		['authorizationBuyRequired']: () => React.ReactNode;
		['authorizationReportError']: () => React.ReactNode;
		['authorizationSiringRequired']: () => React.ReactNode;
		['changeSettingsError']: () => React.ReactNode;
		['chat']: {
			['messageSentError']: () => React.ReactNode;
			['messageSentErrorUserBlocked']: () => React.ReactNode;
			['registrationNeeded']: () => React.ReactNode;
		};
		['commonError']: () => React.ReactNode;
		['disconnectWalletError']: () => React.ReactNode;
		['dragonRequiredForArena']: () => React.ReactNode;
		['dragonRequiredForArenaHeader']: () => React.ReactNode;
		['dragonSelectionError']: () => React.ReactNode;
		['dragonSetArenaError']: () => React.ReactNode;
		['dragonSetArenaError_copy']: () => React.ReactNode;
		['insufficientFunds']: () => React.ReactNode;
		['internetConnection']: () => React.ReactNode;
		['paymentError']: () => React.ReactNode;
		['pricesChange']: () => React.ReactNode;
		['reloadError']: () => React.ReactNode;
		['reloadTooLongError']: () => React.ReactNode;
		['reportError']: () => React.ReactNode;
		['selfReportError']: () => React.ReactNode;
		['unlockMathwallet']: () => React.ReactNode;
		['walletNotConnected']: () => React.ReactNode;
	};
	['faq']: {
		['questions']: {
			['1']: {
				['questions']: {
					['1']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['2']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['3']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['5']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['7']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['8']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['9']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['10']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['11']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['12']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['13']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['14']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
			['2']: {
				['questions']: {
					['1']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['2']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['3']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['5']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['7']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['8']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['9']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['10']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['11']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
			['3']: {
				['questions']: {
					['1']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['2']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['3']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['5']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['7']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['8']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['9']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
			['4']: {
				['questions']: {
					['1']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['2']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['3']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
			['5']: {
				['questions']: {
					['1']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['2']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['3']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['5']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['7']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['8']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['9']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['10']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['11']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['12']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['13']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['14']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['15']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['16']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['17']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
			['6']: {
				['questions']: {
					['1']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['2']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['3']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['5']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['7']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['8']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
			['7']: {
				['questions']: {
					['1']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['2']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['3']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['5']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
		};
	};
	['fight']: {
		['dragonIsBusyError']: () => React.ReactNode;
		['fightFee']: () => React.ReactNode;
		['paymentSuccessful']: () => React.ReactNode;
		['prepareToFight']: () => React.ReactNode;
		['sendRequest']: () => React.ReactNode;
		['startFight']: () => React.ReactNode;
		['state']: {
			['attackerIsPaying']: (param1: React.ReactNode) => React.ReactNode;
			['defenderIsPaying']: (param1: React.ReactNode) => React.ReactNode;
			['pendingAccept']: (param1: React.ReactNode) => React.ReactNode;
			['technicalDefeat']: (param1: React.ReactNode) => React.ReactNode;
			['waitingForPayment']: () => React.ReactNode;
		};
		['techicalDefeatDisclaimer']: () => React.ReactNode;
		['transactionFee']: () => React.ReactNode;
	};
	['fightPreparing']: {
		['award']: {
			['enterAmount']: () => React.ReactNode;
			['helpText']: () => React.ReactNode;
			['other']: () => React.ReactNode;
		};
		['awardReadonly']: {
			['dragonAward']: () => React.ReactNode;
			['dragonSubtitle']: () => React.ReactNode;
			['moneySubtitle']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['defender']: {
			['payBtn']: () => React.ReactNode;
		};
	};
	['giftDragon']: {
		['giftYourselfError']: () => React.ReactNode;
		['incorrectWallet']: () => React.ReactNode;
		['invalidAddressError']: () => React.ReactNode;
		['message']: (param1: React.ReactNode) => React.ReactNode;
		['serverError']: () => React.ReactNode;
		['title']: () => React.ReactNode;
		['walletAddress']: () => React.ReactNode;
	};
	['landing']: {
		['about']: {
			['description']: {
				['1']: () => React.ReactNode;
				['2']: () => React.ReactNode;
			};
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['belovedDragons']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['buyDragon']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['earnTogether']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['expensiveDragons']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['features']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
			['items']: {
				['1']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['2']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['3']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['4']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
			};
			['title']: () => React.ReactNode;
		};
		['fighting']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['joinToUs']: {
			['description']: () => React.ReactNode;
			['disclaimer']: (param1: React.ReactNode) => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['main']: {
			['description']: () => React.ReactNode;
			['header']: () => React.ReactNode;
			['scrollDown']: () => React.ReactNode;
		};
		['makeMoney']: {
			['action']: () => React.ReactNode;
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['pumpUp']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['rarestDragons']: {
			['description']: () => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
	};
	['latestUpdates']: {
		['noUpdates']: () => React.ReactNode;
	};
	['layout']: {
		['startAction']: () => React.ReactNode;
	};
	['mainPage']: {
		['eggBought']: () => React.ReactNode;
	};
	['mainPreSale']: {
		['earningCalculator']: {
			['tooltip']: {
				['text']: () => React.ReactNode;
			};
		};
		['eggPresentation']: {
			['tooltip']: {
				['text']: () => React.ReactNode;
			};
		};
	};
	['marketplace']: {
		['attributes']: {
			['gen']: () => React.ReactNode;
			['moreThen15']: () => React.ReactNode;
			['nonZero']: (param1: React.ReactNode) => React.ReactNode;
			['notAvailable']: () => React.ReactNode;
			['range']: (param1: React.ReactNode) => React.ReactNode;
			['selectGeneType']: (param1: React.ReactNode) => React.ReactNode;
			['zero']: (param1: React.ReactNode) => React.ReactNode;
		};
		['filter']: {
			['battles']: () => React.ReactNode;
			['battlesSelected']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['birthday']: () => React.ReactNode;
			['birthdaySelected']: () => React.ReactNode;
			['dragonBirth']: () => React.ReactNode;
			['goal']: () => React.ReactNode;
			['goalSelected']: (param1: React.ReactNode) => React.ReactNode;
			['maxPrice']: () => React.ReactNode;
			['maxWins']: () => React.ReactNode;
			['minPrice']: () => React.ReactNode;
			['minWins']: () => React.ReactNode;
			['onlyFirstborn']: () => React.ReactNode;
			['priceSelected']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['search']: () => React.ReactNode;
			['searchById']: () => React.ReactNode;
			['type']: () => React.ReactNode;
			['typeAndAttributes']: () => React.ReactNode;
			['typeAndAttributesSelected']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['typeSelected']: (param1: React.ReactNode) => React.ReactNode;
		};
		['filters']: {
			['allFilters']: () => React.ReactNode;
			['type']: () => React.ReactNode;
		};
		['firstborn']: {
			['description']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['noResults']: {
			['disclaimer']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['sort']: {
			['likes']: () => React.ReactNode;
			['price']: () => React.ReactNode;
			['type']: () => React.ReactNode;
			['won']: () => React.ReactNode;
		};
		['viewFilters']: () => React.ReactNode;
	};
	['modal']: {
		['arenaDeposit']: {
			['addButton']: () => React.ReactNode;
			['description']: () => React.ReactNode;
			['title']: () => React.ReactNode;
			['withdrawButton']: () => React.ReactNode;
		};
		['dragonProfile']: {
			['removeFromArenaButton']: () => React.ReactNode;
		};
	};
	['notFoundPage']: {
		['goToMainPageBtnLabel']: () => React.ReactNode;
		['message']: () => React.ReactNode;
		['title']: () => React.ReactNode;
	};
	['notifications']: {
		['battleInviteError']: () => React.ReactNode;
		['buyDragonSuccess']: (param1: React.ReactNode) => React.ReactNode;
		['copied']: () => React.ReactNode;
		['dragonFromArenaSuccess']: () => React.ReactNode;
		['dragonLocked']: () => React.ReactNode;
		['dragonToArenaSuccess']: () => React.ReactNode;
		['newBattleInviteReceived']: () => React.ReactNode;
		['opponentRejectedBattle']: () => React.ReactNode;
		['removedForSiringSuccess']: (param1: React.ReactNode) => React.ReactNode;
		['removedFromSaleSuccess']: (param1: React.ReactNode) => React.ReactNode;
		['reportSuccess']: () => React.ReactNode;
		['setForSaleSuccess']: (param1: React.ReactNode) => React.ReactNode;
		['setForSiringSuccess']: (param1: React.ReactNode) => React.ReactNode;
		['settingsSaved']: () => React.ReactNode;
		['successfulPurchase']: () => React.ReactNode;
	};
	['pages']: {
		['about']: {
			['title']: () => React.ReactNode;
		};
		['arena']: {
			['activeBattles']: () => React.ReactNode;
			['addFirstDragon']: () => React.ReactNode;
			['battleInviteDetails']: () => React.ReactNode;
			['battleRequests']: () => React.ReactNode;
			['closeInvite']: () => React.ReactNode;
			['fightForDragon']: () => React.ReactNode;
			['fightForMoney']: (param1: React.ReactNode) => React.ReactNode;
			['firstStartFight']: () => React.ReactNode;
			['joinFight']: () => React.ReactNode;
			['myDragons']: () => React.ReactNode;
			['needFreeDragon']: () => React.ReactNode;
			['noActiveBattles']: () => React.ReactNode;
			['noActiveRequests']: () => React.ReactNode;
			['noOpponents']: () => React.ReactNode;
			['readyToFight']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['dragons']: {
			['title']: () => React.ReactNode;
		};
		['faq']: {
			['title']: () => React.ReactNode;
		};
		['fightPreparing']: {
			['title']: () => React.ReactNode;
		};
		['fighters']: {
			['title']: () => React.ReactNode;
		};
		['guides']: {
			['title']: () => React.ReactNode;
		};
		['latestUpdates']: {
			['title']: () => React.ReactNode;
		};
		['main']: {
			['title']: () => React.ReactNode;
		};
		['marketplace']: {
			['title']: () => React.ReactNode;
		};
		['privacy']: {
			['title']: () => React.ReactNode;
		};
		['profile']: {
			['title']: () => React.ReactNode;
		};
		['promo']: {
			['title']: () => React.ReactNode;
		};
		['settings']: {
			['title']: () => React.ReactNode;
		};
		['terms']: {
			['title']: () => React.ReactNode;
		};
		['transactions']: {
			['title']: () => React.ReactNode;
		};
	};
	['preSale']: {
		['MainPage']: {
			['Advantages']: {
				['fight']: {
					['subtitle']: () => React.ReactNode;
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['genes']: {
					['subtitle']: () => React.ReactNode;
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['limited']: {
					['subtitle']: () => React.ReactNode;
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['nft']: {
					['subtitle']: () => React.ReactNode;
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['owner']: {
					['subtitle']: () => React.ReactNode;
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
			};
			['DragonsUniverse']: {
				['option1']: {
					['title']: () => React.ReactNode;
				};
				['option2']: {
					['title']: () => React.ReactNode;
				};
				['option3']: {
					['title']: () => React.ReactNode;
				};
				['options']: {
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['step1']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['step2']: {
					['description']: () => React.ReactNode;
					['title1']: () => React.ReactNode;
				};
				['step3']: {
					['title']: () => React.ReactNode;
				};
				['title']: {
					['1']: () => React.ReactNode;
					['2']: () => React.ReactNode;
				};
			};
			['EggList']: {
				['title']: () => React.ReactNode;
			};
			['FollowUs']: {
				['cardTitle']: () => React.ReactNode;
				['title']: {
					['1']: () => React.ReactNode;
					['2']: () => React.ReactNode;
				};
			};
			['MainScreen']: {
				['advantagesBlock']: {
					['1']: {
						['description']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['2']: {
						['description']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['3']: {
						['description']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['4']: {
						['description']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
				};
				['getDragon']: () => React.ReactNode;
				['joinDiscord']: () => React.ReactNode;
				['timerTitle']: () => React.ReactNode;
				['title']: {
					['1']: () => React.ReactNode;
					['2']: () => React.ReactNode;
				};
				['viewPromo']: () => React.ReactNode;
			};
			['OurTeam']: {
				['member']: {
					['1']: {
						['info']: () => React.ReactNode;
						['name']: () => React.ReactNode;
						['position']: () => React.ReactNode;
					};
					['2']: {
						['info']: () => React.ReactNode;
						['name']: () => React.ReactNode;
						['position']: () => React.ReactNode;
					};
					['3']: {
						['info']: () => React.ReactNode;
						['name']: () => React.ReactNode;
						['position']: () => React.ReactNode;
					};
					['4']: {
						['info']: () => React.ReactNode;
						['name']: () => React.ReactNode;
						['position']: () => React.ReactNode;
					};
				};
				['subtitle']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
			['Press']: {
				['title']: () => React.ReactNode;
			};
			['RandomEgg']: {
				['NFTCount']: () => React.ReactNode;
				['breakEggText']: () => React.ReactNode;
				['card']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['mintText1']: () => React.ReactNode;
				['mintText2']: () => React.ReactNode;
				['mintText3']: () => React.ReactNode;
				['text']: {
					['1']: () => React.ReactNode;
					['2']: () => React.ReactNode;
					['3']: () => React.ReactNode;
				};
				['title1']: () => React.ReactNode;
				['title2']: () => React.ReactNode;
			};
			['Slider']: {
				['cryptoDragons']: () => React.ReactNode;
				['description']: {
					['common']: () => React.ReactNode;
					['epic']: () => React.ReactNode;
					['legendary']: () => React.ReactNode;
					['rare']: () => React.ReactNode;
				};
				['moveCursor']: () => React.ReactNode;
				['title1']: () => React.ReactNode;
				['title2']: () => React.ReactNode;
			};
			['VerifiedAddress']: {
				['description']: () => React.ReactNode;
				['goEtherscan']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
			['Waitlist']: {
				['eggsLimitMsg']: () => React.ReactNode;
				['eggsLimitTitle']: () => React.ReactNode;
				['userEggsLeft1']: (param1: React.ReactNode) => React.ReactNode;
				['userEggsLeft2']: (param1: React.ReactNode) => React.ReactNode;
			};
			['WhatWeDo']: {
				['text']: {
					['1']: () => React.ReactNode;
				};
				['title']: () => React.ReactNode;
			};
			['Whitelist']: {
				['availabilityTip']: () => React.ReactNode;
				['cartDescription']: {
					['epic']: () => React.ReactNode;
					['legendary']: () => React.ReactNode;
					['random']: () => React.ReactNode;
				};
				['cartTitle']: () => React.ReactNode;
				['maximumEggsMsg']: () => React.ReactNode;
				['pricePerEgg']: () => React.ReactNode;
				['reserveBtn']: () => React.ReactNode;
				['title1']: () => React.ReactNode;
				['title2']: () => React.ReactNode;
				['title3']: () => React.ReactNode;
				['tooltip']: {
					['text']: () => React.ReactNode;
				};
			};
			['WhoWeAre']: () => React.ReactNode;
			['availableEggs']: {
				['eggsLeft']: () => React.ReactNode;
			};
			['button']: {
				['buyAnEgg']: () => React.ReactNode;
			};
			['earningCalculator']: {
				['calculatorBreedingDragCaption']: () => React.ReactNode;
				['calculatorBreedingTitle']: () => React.ReactNode;
				['calculatorTitle1']: () => React.ReactNode;
				['calculatorTitle2']: () => React.ReactNode;
				['caption1']: () => React.ReactNode;
				['caption2']: () => React.ReactNode;
				['caption3']: () => React.ReactNode;
				['title1']: () => React.ReactNode;
				['title2']: () => React.ReactNode;
			};
			['eggPresentation']: {
				['NFTCount']: () => React.ReactNode;
				['step1']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['step2']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['text']: {
					['1']: () => React.ReactNode;
					['2']: () => React.ReactNode;
					['3']: () => React.ReactNode;
				};
			};
			['mintBtnText']: () => React.ReactNode;
			['reservation1']: {
				['successMsg']: (param1: React.ReactNode) => React.ReactNode;
			};
			['reservation2']: {
				['successMsg']: (param1: React.ReactNode) => React.ReactNode;
			};
			['roadmap']: {
				['status']: {
					['alreadyDone']: () => React.ReactNode;
					['current']: () => React.ReactNode;
					['done']: () => React.ReactNode;
					['inProgress']: () => React.ReactNode;
					['last']: {
						['title']: () => React.ReactNode;
					};
					['soon']: () => React.ReactNode;
				};
				['steps']: {
					['1']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['2']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['3']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['4']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['5']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['6']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['7']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['8']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['9']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['10']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
				};
				['subtitle']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
		['MainScreen']: {
			['mintTimerTitle']: () => React.ReactNode;
		};
		['UserPage']: {
			['MintEgg']: {
				['Title']: () => React.ReactNode;
				['actionExplanation']: () => React.ReactNode;
				['buttonText']: () => React.ReactNode;
				['counterLabel']: () => React.ReactNode;
				['description']: () => React.ReactNode;
			};
			['ReservedEggs']: {
				['reserveEggCard']: {
					['description']: () => React.ReactNode;
					['title']: () => React.ReactNode;
				};
				['title']: () => React.ReactNode;
			};
		};
		['availableEggs']: {
			['eggType']: {
				['epic']: {
					['title']: () => React.ReactNode;
				};
				['legendary']: {
					['title']: () => React.ReactNode;
				};
				['random']: {
					['title']: () => React.ReactNode;
				};
			};
			['epic']: {
				['description1']: () => React.ReactNode;
				['description2']: () => React.ReactNode;
				['tooltip']: () => React.ReactNode;
			};
			['legendary']: {
				['description1']: () => React.ReactNode;
				['description2']: () => React.ReactNode;
				['tooltip']: () => React.ReactNode;
			};
			['random']: {
				['description']: () => React.ReactNode;
				['tooltip']: () => React.ReactNode;
			};
			['subtitle']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
	};
	['profile']: {
		['dragonList']: {
			['addAnotherDragon']: () => React.ReactNode;
			['addDragonCard']: () => React.ReactNode;
			['breedCard']: () => React.ReactNode;
		};
		['settings']: {
			['changeAvatar']: () => React.ReactNode;
			['disconnectWallet']: () => React.ReactNode;
			['disconnectWalletAction']: () => React.ReactNode;
			['disconnectWalletDescription']: (param1: React.ReactNode) => React.ReactNode;
			['disconnectWalletDragonLostDescription']: () => React.ReactNode;
			['disconnectWalletErasionDescription']: () => React.ReactNode;
			['email']: () => React.ReactNode;
			['emailDisclaimer']: () => React.ReactNode;
			['emailPlaceholder']: () => React.ReactNode;
			['nickname']: () => React.ReactNode;
			['nicknameDisclaimer']: () => React.ReactNode;
			['nicknamePlaceholder']: () => React.ReactNode;
			['title']: () => React.ReactNode;
			['wrongEmail']: () => React.ReactNode;
			['wrongNickname']: () => React.ReactNode;
			['yourWalletAddress']: (param1: React.ReactNode) => React.ReactNode;
		};
	};
	['project']: {
		['name']: () => React.ReactNode;
	};
	['putForSiring']: {
		['duration']: {
			['errorLabel']: () => React.ReactNode;
			['label']: () => React.ReactNode;
			['tooltip']: {
				['text']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
		['endPrice']: {
			['errorLabel']: () => React.ReactNode;
			['label']: () => React.ReactNode;
			['tooltip']: {
				['text']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
		['startPrice']: {
			['errorLabel']: () => React.ReactNode;
			['label']: () => React.ReactNode;
			['tooltip']: {
				['text']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
	};
	['report']: {
		['reportLabel']: () => React.ReactNode;
		['reportPlaceholder']: () => React.ReactNode;
	};
	['sell']: {
		['duration']: {
			['errorLabel']: () => React.ReactNode;
			['label']: () => React.ReactNode;
			['tooltip']: {
				['text']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
		['endPrice']: {
			['errorLabel']: () => React.ReactNode;
			['label']: () => React.ReactNode;
			['tooltip']: {
				['text']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
		['startPrice']: {
			['errorLabel']: () => React.ReactNode;
			['label']: () => React.ReactNode;
			['tooltip']: {
				['text']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
		};
	};
	['share']: {
		['orCopy']: () => React.ReactNode;
		['text']: () => React.ReactNode;
		['title']: () => React.ReactNode;
	};
	['transaction']: {
		['inProgress']: () => React.ReactNode;
		['type']: {
			['buyDragon']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['buyDragonFromPlatform']: (param1: React.ReactNode) => React.ReactNode;
			['eggBought']: (param1: React.ReactNode) => React.ReactNode;
			['eggClaimed']: (param1: React.ReactNode) => React.ReactNode;
			['eggClaimedOne']: () => React.ReactNode;
			['eggPresaleOne']: () => React.ReactNode;
			['eggPresold']: (param1: React.ReactNode) => React.ReactNode;
			['loseArena']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['openEgg']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['putDragonInArena']: (param1: React.ReactNode) => React.ReactNode;
			['receiveGift']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['sellDragon']: (param1: React.ReactNode) => React.ReactNode;
			['sendGift']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['siringDragon']: (param1: React.ReactNode) => React.ReactNode;
			['siringOwnDragons']: (param1: React.ReactNode, param2: React.ReactNode, param3: React.ReactNode) => React.ReactNode;
			['siringWithMyDragon']: (param1: React.ReactNode, param2: React.ReactNode, param3: React.ReactNode) => React.ReactNode;
			['siringWithOthersDragon']: (param1: React.ReactNode, param2: React.ReactNode, param3: React.ReactNode) => React.ReactNode;
			['successfulDragonSale']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['transferredBalanceFromSiring']: () => React.ReactNode;
			['winArena']: (param1: React.ReactNode, param2: React.ReactNode) => React.ReactNode;
			['withdrawDragonFromArena']: (param1: React.ReactNode) => React.ReactNode;
			['withdrawDragonFromSale']: (param1: React.ReactNode) => React.ReactNode;
			['withdrawDragonFromSiring']: (param1: React.ReactNode) => React.ReactNode;
		};
		['viewDetails']: () => React.ReactNode;
	};
	['transactions']: {
		['noTransactions']: () => React.ReactNode;
		['noTransactionsSubtitle']: () => React.ReactNode;
	};
	['user']: {
		['copyAddress']: () => React.ReactNode;
		['dragons']: {
			['buyDragon']: () => React.ReactNode;
			['noDragons']: () => React.ReactNode;
			['noDragonsDescription']: () => React.ReactNode;
			['noDragonsDetailed']: () => React.ReactNode;
		};
		['report']: {
			['reportDescription']: () => React.ReactNode;
		};
		['reportUser']: () => React.ReactNode;
		['userBlocked']: () => React.ReactNode;
		['yourAccountBlocked']: () => React.ReactNode;
	};
	['variable']: {
		['askQuestionEmail']: () => React.ReactNode;
		['contactUsEmail']: () => React.ReactNode;
		['dragonPaperPath']: () => React.ReactNode;
		['legendPath']: () => React.ReactNode;
		['privacyPolicyPath']: () => React.ReactNode;
		['smartContractsPath']: () => React.ReactNode;
		['termsOfUsePath']: () => React.ReactNode;
	};
	['withdrawMoney']: {
		['balanceSuccessfullyWithdrawn']: () => React.ReactNode;
		['commissionError']: () => React.ReactNode;
		['description']: () => React.ReactNode;
		['header']: () => React.ReactNode;
		['transferMoneyLabel']: () => React.ReactNode;
		['transferMoneyStatus']: () => React.ReactNode;
		['userBalance']: () => React.ReactNode;
	};
	['wrongNetwork']: {
		['subtitle']: () => React.ReactNode;
		['title']: () => React.ReactNode;
	};
};
