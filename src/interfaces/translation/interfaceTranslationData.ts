import React from 'react';

export type ITranslationData = {
	['about']: {
		['text']: {
			['2']: () => React.ReactNode;
		};
		['weAreInSocial']: () => React.ReactNode;
	};
	['auth']: {
		['coinbaseDescription']: () => React.ReactNode;
		['createAccount']: () => React.ReactNode;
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
			['youWon']: () => React.ReactNode;
		};
	};
	['breed']: {
		['action']: () => React.ReactNode;
		['birthingFee']: () => React.ReactNode;
		['transactionFee']: () => React.ReactNode;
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
		['and']: () => React.ReactNode;
		['anonymous']: () => React.ReactNode;
		['areYouSure']: () => React.ReactNode;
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
		['days']: () => React.ReactNode;
		['estimatedDescription']: () => React.ReactNode;
		['estimatedTotal']: () => React.ReactNode;
		['fight']: () => React.ReactNode;
		['forSale']: () => React.ReactNode;
		['free']: () => React.ReactNode;
		['fullProfile']: () => React.ReactNode;
		['gasFee']: () => React.ReactNode;
		['goMarket']: () => React.ReactNode;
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
		['next']: () => React.ReactNode;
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
	['errors']: {
		['authorizationReportError']: () => React.ReactNode;
		['changeSettingsError']: () => React.ReactNode;
		['chat']: {
			['messageSentError']: () => React.ReactNode;
			['messageSentErrorUserBlocked']: () => React.ReactNode;
			['registrationNeeded']: () => React.ReactNode;
		};
		['commonError']: () => React.ReactNode;
		['disconnectWalletError']: () => React.ReactNode;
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
					['4']: {
						['answer']: () => React.ReactNode;
					};
				};
			};
			['2']: {
				['questions']: {
					['8']: {
						['answer']: () => React.ReactNode;
					};
					['9']: {
						['question']: () => React.ReactNode;
					};
					['10']: {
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
					['3']: {
						['answer']: () => React.ReactNode;
					};
					['5']: {
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
					};
				};
			};
			['4']: {
				['section']: () => React.ReactNode;
			};
			['5']: {
				['questions']: {
					['2']: {
						['question']: () => React.ReactNode;
					};
					['3']: {
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['5']: {
						['question']: () => React.ReactNode;
					};
					['6']: {
						['question']: () => React.ReactNode;
					};
					['9']: {
						['question']: () => React.ReactNode;
					};
					['10']: {
						['question']: () => React.ReactNode;
					};
					['11']: {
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
				};
				['section']: () => React.ReactNode;
			};
			['6']: {
				['questions']: {
					['1']: {
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
						['question']: () => React.ReactNode;
					};
					['6']: {
						['answer']: () => React.ReactNode;
					};
					['7']: {
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
			['7']: {
				['questions']: {
					['3']: {
						['question']: () => React.ReactNode;
					};
					['4']: {
						['answer']: () => React.ReactNode;
					};
					['5']: {
						['question']: () => React.ReactNode;
					};
				};
				['section']: () => React.ReactNode;
			};
		};
	};
	['fight']: {
		['fightFee']: () => React.ReactNode;
		['paymentSuccessful']: () => React.ReactNode;
		['sendRequest']: () => React.ReactNode;
		['startFight']: () => React.ReactNode;
		['state']: {
			['pendingAccept']: (param1: React.ReactNode) => React.ReactNode;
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
			['moneySubtitle']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['defender']: {
			['payBtn']: () => React.ReactNode;
		};
	};
	['landing']: {
		['about']: {
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['earnTogether']: {
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['features']: {
			['headerInner']: () => React.ReactNode;
			['items']: {
				['1']: {
					['title']: () => React.ReactNode;
				};
				['2']: {
					['title']: () => React.ReactNode;
				};
				['3']: {
					['title']: () => React.ReactNode;
				};
				['4']: {
					['title']: () => React.ReactNode;
				};
			};
			['title']: () => React.ReactNode;
		};
		['fighting']: {
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['headerInner']: () => React.ReactNode;
		};
		['joinToUs']: {
			['description']: () => React.ReactNode;
			['disclaimer']: (param1: React.ReactNode) => React.ReactNode;
			['header']: (param1: React.ReactNode) => React.ReactNode;
		};
		['main']: {
			['scrollDown']: () => React.ReactNode;
		};
		['makeMoney']: {
			['action']: () => React.ReactNode;
			['headerInner']: () => React.ReactNode;
			['title']: () => React.ReactNode;
		};
		['pumpUp']: {
			['header']: (param1: React.ReactNode) => React.ReactNode;
			['title']: () => React.ReactNode;
		};
	};
	['latestUpdates']: {
		['noUpdates']: () => React.ReactNode;
	};
	['layout']: {
		['startAction']: () => React.ReactNode;
	};
	['maintenance']: {
		['description']: () => React.ReactNode;
		['title']: () => React.ReactNode;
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
	['notFoundPage']: {
		['goToMainPageBtnLabel']: () => React.ReactNode;
		['message']: () => React.ReactNode;
		['title']: () => React.ReactNode;
	};
	['notifications']: {
		['battleInviteError']: () => React.ReactNode;
		['copied']: () => React.ReactNode;
		['newBattleInviteReceived']: () => React.ReactNode;
		['opponentRejectedBattle']: () => React.ReactNode;
		['reportSuccess']: () => React.ReactNode;
		['settingsSaved']: () => React.ReactNode;
		['successfulPurchase']: () => React.ReactNode;
	};
	['pages']: {
		['about']: {
			['title']: () => React.ReactNode;
		};
		['faq']: {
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
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['genes']: {
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['limited']: {
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['nft']: {
					['subtitle']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
				['owner']: {
					['title1']: () => React.ReactNode;
					['title2']: () => React.ReactNode;
				};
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
					['3']: {
						['title']: () => React.ReactNode;
					};
					['4']: {
						['title']: () => React.ReactNode;
					};
				};
				['joinDiscord']: () => React.ReactNode;
				['timerTitle']: () => React.ReactNode;
				['title']: {
					['1']: () => React.ReactNode;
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
			};
			['Press']: {
				['title']: () => React.ReactNode;
			};
			['Slider']: {
				['moveCursor']: () => React.ReactNode;
				['title1']: () => React.ReactNode;
			};
			['VerifiedAddress']: {
				['goEtherscan']: () => React.ReactNode;
				['title']: () => React.ReactNode;
			};
			['WhatWeDo']: {
				['title']: () => React.ReactNode;
			};
			['Whitelist']: {
				['availabilityTip']: () => React.ReactNode;
				['cartTitle']: () => React.ReactNode;
				['title1']: () => React.ReactNode;
				['title3']: () => React.ReactNode;
			};
			['WhoWeAre']: () => React.ReactNode;
			['earningCalculator']: {
				['calculatorBreedingDragCaption']: () => React.ReactNode;
				['calculatorBreedingTitle']: () => React.ReactNode;
				['calculatorTitle2']: () => React.ReactNode;
				['caption1']: () => React.ReactNode;
				['caption2']: () => React.ReactNode;
				['title1']: () => React.ReactNode;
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
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['2']: {
						['title']: () => React.ReactNode;
					};
					['3']: {
						['description']: () => React.ReactNode;
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['4']: {
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['5']: {
						['subtitle']: () => React.ReactNode;
						['title']: () => React.ReactNode;
					};
					['6']: {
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
				['title']: () => React.ReactNode;
			};
			['subscribeForUpdate']: {
				['description']: () => React.ReactNode;
				['description1']: () => React.ReactNode;
				['description2']: () => React.ReactNode;
				['emailAlreadyExist']: () => React.ReactNode;
				['incorrectEmail']: () => React.ReactNode;
				['subscribeButton']: () => React.ReactNode;
				['successful']: () => React.ReactNode;
				['title']: () => React.ReactNode;
				['warning']: () => React.ReactNode;
			};
		};
		['MainScreen']: {
			['mintTimerTitle']: () => React.ReactNode;
		};
	};
	['profile']: {
		['settings']: {
			['changeAvatar']: () => React.ReactNode;
			['disconnectWallet']: () => React.ReactNode;
			['disconnectWalletDescription']: (param1: React.ReactNode) => React.ReactNode;
			['disconnectWalletErasionDescription']: () => React.ReactNode;
			['disconnectWalletLostDescription']: () => React.ReactNode;
			['email']: () => React.ReactNode;
			['emailDisclaimer']: () => React.ReactNode;
			['emailPlaceholder']: () => React.ReactNode;
			['nickname']: () => React.ReactNode;
			['nicknamePlaceholder']: () => React.ReactNode;
			['title']: () => React.ReactNode;
			['wrongEmail']: () => React.ReactNode;
			['wrongNickname']: () => React.ReactNode;
			['yourWalletAddress']: (param1: React.ReactNode) => React.ReactNode;
		};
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
	['subscriptionModal']: {
		['description']: () => React.ReactNode;
		['doneButton']: () => React.ReactNode;
		['title']: () => React.ReactNode;
	};
	['transaction']: {
		['inProgress']: () => React.ReactNode;
		['type']: {
			['transferredBalanceFromSiring']: () => React.ReactNode;
		};
		['viewDetails']: () => React.ReactNode;
	};
	['transactions']: {
		['noTransactions']: () => React.ReactNode;
		['noTransactionsSubtitle']: () => React.ReactNode;
	};
	['user']: {
		['copyAddress']: () => React.ReactNode;
		['report']: {
			['reportDescription']: () => React.ReactNode;
		};
		['reportUser']: () => React.ReactNode;
		['userBlocked']: () => React.ReactNode;
		['yourAccountBlocked']: () => React.ReactNode;
	};
	['variable']: {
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
