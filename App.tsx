// FIX: Import `useMemo` from React to resolve 'Cannot find name' error.
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { SendMoneyFlow } from './components/SendMoneyFlow';
import { Recipients } from './components/Recipients';
import { Transaction, Recipient, TransactionStatus, Card, Notification, NotificationType, TransferLimits, Country, LoanApplication, LoanApplicationStatus, Account, VerificationLevel, CryptoHolding, CryptoAsset, SubscriptionService, AppleCardDetails, AppleCardTransaction, SpendingLimit, SpendingCategory, TravelPlan, TravelPlanStatus, SecuritySettings, TrustedDevice, UserProfile, PlatformSettings, PlatformTheme, View, Task, FlightBooking, UtilityBill, UtilityBiller, AdvisorResponse, BalanceDisplayMode, AccountType } from './types';
import { INITIAL_RECIPIENTS, INITIAL_TRANSACTIONS, INITIAL_CARDS, INITIAL_CARD_TRANSACTIONS, INITIAL_TRANSFER_LIMITS, SELF_RECIPIENT, INITIAL_ACCOUNTS, INITIAL_CRYPTO_HOLDINGS, INITIAL_CRYPTO_ASSETS, CRYPTO_TRADE_FEE_PERCENT, INITIAL_SUBSCRIPTIONS, INITIAL_APPLE_CARD_DETAILS, INITIAL_APPLE_CARD_TRANSACTIONS, INITIAL_TRAVEL_PLANS, INITIAL_SECURITY_SETTINGS, INITIAL_TRUSTED_DEVICES, USER_PROFILE, INITIAL_PLATFORM_SETTINGS, THEME_COLORS, INITIAL_TASKS, INITIAL_FLIGHT_BOOKINGS, INITIAL_UTILITY_BILLS, UTILITY_BILLERS, SUPPORTED_COUNTRIES } from './constants';
import { Welcome } from './components/Welcome';
import { ProfileSignIn } from './components/ProfileSignIn';
import { ActivityLog } from './components/ActivityLog';
import { Security } from './components/Settings';
import { CardManagement } from './components/CardManagement';
import { Loans } from './components/Loans';
import { Support } from './components/Support';
import { Accounts } from './components/Accounts';
import { CryptoDashboard } from './components/CryptoDashboard';
import { ServicesDashboard } from './components/ServicesDashboard';
import { LogoutConfirmationModal } from './components/LogoutConfirmationModal';
import { InactivityModal } from './components/InactivityModal';
import { TravelCheckIn } from './components/TravelCheckIn';
import { PlatformFeatures } from './components/PlatformFeatures';
import { DynamicIslandSimulator } from './components/DynamicIslandSimulator';
import { BankingChat } from './components/BankingChat';
import { Tasks } from './components/Tasks';
import { Flights } from './components/Flights';
import { Utilities } from './components/Utilities';
import { Integrations } from './components/Integrations';
import { FinancialAdvisor } from './components/FinancialAdvisor';
import {
  sendTransactionalEmail,
  generateTransactionReceiptEmail,
  generateNewRecipientEmail,
  generateCardStatusEmail,
  generateFundsArrivedEmail,
  sendSmsNotification,
  generateLoginAlertEmail,
  generateLoginAlertSms,
  generateNewRecipientSms,
  generateTransactionReceiptSms,
  generateWelcomeEmail,
  generateWelcomeSms,
  generateDepositConfirmationEmail,
  generateDepositConfirmationSms,
  generateTaskReminderEmail,
  generateTaskReminderSms
} from './services/notificationService';
import { getFinancialAnalysis } from './services/geminiService';
import { OpeningSequence } from './components/OpeningSequence';
import { LoggingOut } from './components/LoggingOut';
import { AdvancedFirstPage } from './components/AdvancedFirstPage';
import { Insurance } from './components/Insurance';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { LoggedOut } from './components/LoggedOut';


type AuthStatus = 'initializing' | 'intro' | 'loggedOut' | 'profileSignIn' | 'loggedIn' | 'locked';

const INACTIVITY_WARNING_TIMEOUT = 9 * 60 * 1000; // 9 minutes
const INACTIVITY_MODAL_COUNTDOWN = 60; // 60 seconds

const USER_EMAIL = "eleanor.vance@apexbank.com";
const USER_NAME = "Eleanor Vance";
const USER_PHONE = "+1-555-012-1234";

function App() {
  const [authStatus, setAuthStatus] = useState<AuthStatus>('intro');
  const [balanceDisplayMode, setBalanceDisplayMode] = useState<BalanceDisplayMode>('global');
  const [isNewAccountLogin, setIsNewAccountLogin] = useState(false);
  const [activeView, setActiveView] = useState<View>('dashboard');
  const [accounts, setAccounts] = useState<Account[]>(INITIAL_ACCOUNTS);
  const [recipients, setRecipients] = useState<Recipient[]>(INITIAL_RECIPIENTS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [cards, setCards] = useState<Card[]>(INITIAL_CARDS);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [transferLimits, setTransferLimits] = useState<TransferLimits>(INITIAL_TRANSFER_LIMITS);
  const [loanApplications, setLoanApplications] = useState<LoanApplication[]>([]);
  const [verificationLevel, setVerificationLevel] = useState<VerificationLevel>(VerificationLevel.UNVERIFIED);
  const [cryptoHoldings, setCryptoHoldings] = useState<CryptoHolding[]>(INITIAL_CRYPTO_HOLDINGS);
  const [cryptoAssets, setCryptoAssets] = useState<CryptoAsset[]>(INITIAL_CRYPTO_ASSETS);
  const [subscriptions, setSubscriptions] = useState<SubscriptionService[]>(INITIAL_SUBSCRIPTIONS);
  const [appleCardDetails, setAppleCardDetails] = useState<AppleCardDetails>(INITIAL_APPLE_CARD_DETAILS);
  const [appleCardTransactions, setAppleCardTransactions] = useState<AppleCardTransaction[]>(INITIAL_APPLE_CARD_TRANSACTIONS);
  const [travelPlans, setTravelPlans] = useState<TravelPlan[]>(INITIAL_TRAVEL_PLANS);
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(INITIAL_SECURITY_SETTINGS);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(INITIAL_PLATFORM_SETTINGS);
  const [trustedDevices, setTrustedDevices] = useState<TrustedDevice[]>(INITIAL_TRUSTED_DEVICES);
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [flightBookings, setFlightBookings] = useState<FlightBooking[]>(INITIAL_FLIGHT_BOOKINGS);
  const [utilityBills, setUtilityBills] = useState<UtilityBill[]>(INITIAL_UTILITY_BILLS);
  const utilityBillers = UTILITY_BILLERS; // This is constant for now
  const [linkedServices, setLinkedServices] = useState<Record<string, string>>({});
  const [financialAnalysis, setFinancialAnalysis] = useState<AdvisorResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [showInactivityModal, setShowInactivityModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  const inactivityTimerRef = React.useRef<number>();
  
  // FIX: Add explicit boolean type to the 'isNewAccount' parameter to resolve potential type inference issues in strict mode when the function is called without arguments.
  const handleCredentialsSuccess = (isNewAccount: boolean = false) => {
    setIsNewAccountLogin(isNewAccount);
    setAuthStatus('profileSignIn');
  };

  const handleEnterDashboard = () => {
    setAuthStatus('initializing');
  };
  
  const handleInitiateLogout = () => {
    setIsLogoutModalOpen(true);
  };

  const handleFinalizeLogout = useCallback(() => {
    setAuthStatus('locked');
    setActiveView('dashboard');
    setNotifications([]); // Clear notifications on logout
    setIsLoggingOut(false); // Hide logging out screen
  }, []);

  const handleConfirmLogout = useCallback(() => {
    clearTimeout(inactivityTimerRef.current);
    setShowInactivityModal(false);
    setIsLogoutModalOpen(false);
    setIsLoggingOut(true); // Show logging out screen
  }, []);

  const handleRelogin = () => {
    // This will just transition to the profile sign in, which then transitions to initializing
    setAuthStatus('profileSignIn');
  };

  const addNotification = useCallback((type: NotificationType, title: string, message: string, linkTo?: View) => {
    const newNotification: Notification = {
      id: `notif_${Date.now()}`,
      type,
      title,
      message,
      timestamp: new Date(),
      read: false,
      linkTo,
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);
  
  useEffect(() => {
    if (authStatus === 'loggedIn') {
      if (isNewAccountLogin) {
          addNotification(
              NotificationType.SECURITY,
              'Welcome to ApexBank!',
              'Your account has been successfully created. We\'re glad to have you.',
              'dashboard'
          );
          const { subject, body } = generateWelcomeEmail(USER_NAME);
          sendTransactionalEmail(USER_EMAIL, subject, body);
          sendSmsNotification(USER_PHONE, generateWelcomeSms(USER_NAME));
      } else {
          addNotification(
              NotificationType.SECURITY,
              'Successful Sign In',
              'Your account was accessed from a new device. If this was not you, please contact support.',
              'security'
          );
          const { subject, body } = generateLoginAlertEmail(USER_NAME);
          sendTransactionalEmail(USER_EMAIL, subject, body);
          sendSmsNotification(USER_PHONE, generateLoginAlertSms());
      }
    }
  }, [authStatus, isNewAccountLogin, addNotification]);

  // Task Reminder System
  useEffect(() => {
    const checkTaskDeadlines = () => {
        const today = new Date();
        const todayString = today.toDateString();
        const taskIdsToUpdate: string[] = [];

        tasks.forEach(task => {
            if (task.dueDate && !task.completed && !task.notificationSent) {
                if (new Date(task.dueDate).toDateString() === todayString) {
                    addNotification(
                        NotificationType.TASK,
                        'Task Due Today',
                        `Your task "${task.text}" is due today.`,
                        'tasks'
                    );

                    const { subject, body } = generateTaskReminderEmail(USER_NAME, task.text, task.dueDate);
                    sendTransactionalEmail(USER_EMAIL, subject, body);
                    sendSmsNotification(USER_PHONE, generateTaskReminderSms(task.text));

                    taskIdsToUpdate.push(task.id);
                }
            }
        });

        if (taskIdsToUpdate.length > 0) {
            setTasks(prevTasks =>
                prevTasks.map(task =>
                    taskIdsToUpdate.includes(task.id)
                        ? { ...task, notificationSent: true }
                        : task
                )
            );
        }
    };

    if(authStatus === 'loggedIn') {
      // Check once on load, then every minute
      checkTaskDeadlines();
      const intervalId = setInterval(checkTaskDeadlines, 60 * 1000);
      return () => clearInterval(intervalId);
    }
  }, [tasks, addNotification, authStatus]);


  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const addRecipient = (data: { fullName: string; bankName: string; accountNumber: string; swiftBic: string; country: Country; cashPickupEnabled: boolean; nickname?: string; }) => {
    const maskedAccountNumber = `**** **** **** ${data.accountNumber.slice(-4)}`;
    
    const newRecipient: Recipient = {
      id: `rec_${Date.now()}`,
      fullName: data.fullName,
      nickname: data.nickname,
      bankName: data.bankName,
      accountNumber: maskedAccountNumber,
      country: data.country,
      deliveryOptions: {
        bankDeposit: true,
        cardDeposit: Math.random() > 0.5, // Randomize for demo
        cashPickup: data.cashPickupEnabled,
      },
      realDetails: {
        accountNumber: data.accountNumber,
        swiftBic: data.swiftBic,
      },
      recipientType: 'bank',
    };
    setRecipients(prev => [...prev, newRecipient]);
    addNotification(
        NotificationType.SECURITY,
        'New Recipient Added',
        `"${newRecipient.fullName}" was added to your recipients list.`,
        'recipients'
    );

    const { subject, body } = generateNewRecipientEmail(USER_NAME, newRecipient.fullName);
    sendTransactionalEmail(USER_EMAIL, subject, body);
    sendSmsNotification(USER_PHONE, generateNewRecipientSms(newRecipient.fullName));
  };
  
  const handleUpdateRecipient = (recipientId: string, data: any) => {
    setRecipients(prev => prev.map(r => {
      if (r.id === recipientId) {
        return {
          ...r,
          fullName: data.fullName,
          bankName: data.bankName,
          country: data.country,
          deliveryOptions: { ...r.deliveryOptions, cashPickup: data.cashPickupEnabled },
          realDetails: { accountNumber: data.accountNumber, swiftBic: data.swiftBic },
          accountNumber: `**** **** **** ${data.accountNumber.slice(-4)}`
        };
      }
      return r;
    }));
    addNotification(NotificationType.SECURITY, 'Recipient Updated', `Details for ${data.fullName} were successfully updated.`, 'recipients');
  };

  const handleLinkService = (serviceName: string, identifier: string) => {
    setLinkedServices(prev => ({ ...prev, [serviceName]: identifier }));

    const newRecipient: Recipient = {
        id: `rec_srv_${Date.now()}`,
        fullName: `${serviceName} Contact`,
        nickname: identifier,
        bankName: serviceName, // Use service name as bank name for display
        accountNumber: identifier, // Display the identifier directly
        country: SUPPORTED_COUNTRIES[0], // Assume US for simplicity
        deliveryOptions: { bankDeposit: true, cardDeposit: false, cashPickup: false },
        realDetails: { accountNumber: identifier, swiftBic: serviceName.toUpperCase() },
        recipientType: 'service',
        serviceName,
    };
    setRecipients(prev => [...prev, newRecipient]);
    addNotification(NotificationType.SECURITY, 'Service Linked', `${serviceName} has been linked and added as a recipient.`, 'integrations');
  };

  const handleUpdateRecipientNickname = (recipientId: string, nickname: string) => {
    setRecipients(prev =>
      prev.map(r => (r.id === recipientId ? { ...r, nickname } : r))
    );
     addNotification(
        NotificationType.SECURITY,
        'Recipient Updated',
        `A nickname was updated for one of your recipients.`,
        'recipients'
    );
  };
  
  const handleUpdateAccountNickname = (accountId: string, nickname: string) => {
    setAccounts(prevAccounts =>
      prevAccounts.map(acc =>
        acc.id === accountId ? { ...acc, nickname } : acc
      )
    );
    addNotification(
      NotificationType.SECURITY,
      'Account Nickname Updated',
      `Your account nickname has been successfully updated.`,
      'accounts'
    );
  };

  const addLoanApplication = (appData: Omit<LoanApplication, 'id' | 'status' | 'submittedDate'>) => {
      const newApplication: LoanApplication = {
          ...appData,
          id: `loan_${Date.now()}`,
          status: LoanApplicationStatus.PENDING,
          submittedDate: new Date(),
      };
      setLoanApplications(prev => [newApplication, ...prev]);
      
      // Simulate review process
      setTimeout(() => {
          setLoanApplications(prev => prev.map(app => {
              if (app.id === newApplication.id) {
                  const isApproved = Math.random() > 0.3; // 70% chance of approval
                  const newStatus = isApproved ? LoanApplicationStatus.APPROVED : LoanApplicationStatus.REJECTED;
                  addNotification(
                      NotificationType.LOAN,
                      `Loan Application ${newStatus}`,
                      `Your application for a ${app.loanProduct.name} of ${app.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} has been ${newStatus.toLowerCase()}.`,
                      'loans'
                  );
                  if (newStatus === LoanApplicationStatus.APPROVED) {
                    // Find checking account to deposit funds
                    setAccounts(prevAccounts => prevAccounts.map(acc => {
                        if (acc.type === 'Global Checking') {
                            return { ...acc, balance: acc.balance + app.amount };
                        }
                        return acc;
                    }));
                    addNotification(
                        NotificationType.TRANSACTION,
                        'Funds Disbursed',
                        `${app.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} has been disbursed to your account.`,
                        'accounts'
                    );
                  }
                  return { ...app, status: newStatus };
              }
              return app;
          }));
      }, 5000); // 5 second review
  };

  const createTransaction = (txData: Omit<Transaction, 'id' | 'status' | 'estimatedArrival' | 'statusTimestamps' | 'type'>): Transaction | null => {
    const now = new Date();
    const totalCost = txData.sendAmount + txData.fee;
    
    const sourceAccount = accounts.find(acc => acc.id === txData.accountId);
    if (!sourceAccount || sourceAccount.balance < totalCost) {
        addNotification(NotificationType.TRANSACTION, 'Transaction Failed', 'Insufficient funds for this transfer.', 'send');
        return null;
    }

    // --- Limit Checking ---
    const today = new Date();
    today.setHours(0,0,0,0);
    const dailyTx = transactions.filter(t => t.statusTimestamps[TransactionStatus.SUBMITTED].getTime() >= today.getTime());
    if (dailyTx.length >= transferLimits.daily.count) {
      addNotification(NotificationType.TRANSACTION, 'Transaction Failed', 'You have exceeded your daily transaction limit.', 'security');
      return null;
    }

    const newTransaction: Transaction = {
      ...txData,
      id: `txn_${now.getTime()}`,
      status: TransactionStatus.SUBMITTED,
      estimatedArrival: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000), // 2 days
      requiresAuth: true,
      statusTimestamps: {
        [TransactionStatus.SUBMITTED]: now,
      },
      description: `Transfer to ${txData.recipient.fullName}`,
      type: 'debit',
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setAccounts(prevAccounts => prevAccounts.map(acc => 
        acc.id === txData.accountId ? { ...acc, balance: acc.balance - totalCost } : acc
    ));
    addNotification(
        NotificationType.TRANSACTION,
        'Transfer Submitted',
        `Your transfer of ${txData.sendAmount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} to ${txData.recipient.fullName} has been submitted.`,
        'history'
    );

    const { subject, body } = generateTransactionReceiptEmail(newTransaction, USER_NAME);
    sendTransactionalEmail(USER_EMAIL, subject, body);
    sendSmsNotification(USER_PHONE, generateTransactionReceiptSms(newTransaction));


    return newTransaction;
  };
  
  const addFunds = (amount: number, cardLastFour: string, cardNetwork: 'Visa' | 'Mastercard') => {
    const now = new Date();
    const checkingAccount = accounts.find(acc => acc.type === AccountType.CHECKING);
    if (!checkingAccount) return;
    
    const newDeposit: Transaction = {
      id: `txn_${now.getTime()}`,
      accountId: checkingAccount.id,
      recipient: SELF_RECIPIENT,
      sendAmount: amount,
      receiveAmount: amount,
      fee: 0,
      exchangeRate: 1,
      status: TransactionStatus.FUNDS_ARRIVED,
      estimatedArrival: now,
      statusTimestamps: {
        [TransactionStatus.SUBMITTED]: now,
        [TransactionStatus.FUNDS_ARRIVED]: now,
      },
      description: `Deposit from ${cardNetwork} **** ${cardLastFour}`,
      type: 'credit',
      purpose: 'Account Deposit',
    };

    setTransactions(prev => [newDeposit, ...prev]);
    setAccounts(prevAccounts => prevAccounts.map(acc => 
        acc.id === checkingAccount.id ? { ...acc, balance: acc.balance + amount } : acc
    ));
    addNotification(
        NotificationType.TRANSACTION,
        'Funds Added',
        `${amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} has been added to your account.`,
        'accounts'
    );

    const { subject, body } = generateDepositConfirmationEmail(USER_NAME, amount, cardLastFour);
    sendTransactionalEmail(USER_EMAIL, subject, body);
    sendSmsNotification(USER_PHONE, generateDepositConfirmationSms(amount, cardLastFour));
  };

  const addCard = (cardData: Omit<Card, 'id' | 'isFrozen'>) => {
    const newCard: Card = {
        ...cardData,
        id: `card_${Date.now()}`,
        isFrozen: false,
    };
    setCards(prev => [...prev, newCard]);
    addNotification(
        NotificationType.CARD,
        'New Card Added',
        `A new ${cardData.network} card ending in ${cardData.lastFour} has been added to your account.`,
        'cards'
    );
  };

  const handleToggleFreeze = (cardId: string) => {
    let updatedCard: Card | undefined;
    setCards(prev => prev.map(c => {
        if (c.id === cardId) {
            updatedCard = { ...c, isFrozen: !c.isFrozen };
            return updatedCard;
        }
        return c;
    }));

    if (updatedCard) {
        const isNowFrozen = updatedCard.isFrozen;
        addNotification(
            NotificationType.CARD,
            isNowFrozen ? 'Card Frozen' : 'Card Unfrozen',
            `Your ${updatedCard.network} card ending in ${updatedCard.lastFour} has been ${isNowFrozen ? 'frozen' : 'unfrozen'}.`,
            'cards'
        );

        const { subject, body } = generateCardStatusEmail(USER_NAME, isNowFrozen, updatedCard.lastFour);
        sendTransactionalEmail(USER_EMAIL, subject, body);
    }
  };
  
  const handlePaySubscription = (subscriptionId: string) => {
    const sub = subscriptions.find(s => s.id === subscriptionId);
    const checkingAccount = accounts.find(acc => acc.type === 'Global Checking');

    if (!sub || !checkingAccount || checkingAccount.balance < sub.amount) {
      addNotification(NotificationType.SUBSCRIPTION, 'Payment Failed', `Insufficient funds to pay for ${sub?.provider}.`, 'accounts');
      return false;
    }

    // Deduct from account
    setAccounts(prev => prev.map(acc => 
      acc.id === checkingAccount.id ? { ...acc, balance: acc.balance - sub.amount } : acc
    ));

    // Create a transaction record
    const now = new Date();
    const newTransaction: Transaction = {
      id: `txn_sub_${now.getTime()}`,
      accountId: checkingAccount.id,
      recipient: { ...SELF_RECIPIENT, fullName: sub.provider, bankName: 'Bill Payment' },
      sendAmount: sub.amount,
      receiveAmount: sub.amount,
      fee: 0,
      exchangeRate: 1,
      status: TransactionStatus.FUNDS_ARRIVED,
      estimatedArrival: now,
      statusTimestamps: { [TransactionStatus.SUBMITTED]: now, [TransactionStatus.FUNDS_ARRIVED]: now },
      description: `Payment for ${sub.provider} - ${sub.plan}`,
      type: 'debit',
      purpose: 'Bill Payment',
    };
    setTransactions(prev => [newTransaction, ...prev]);

    // Mark subscription as paid
    setSubscriptions(prev => prev.map(s => s.id === subscriptionId ? { ...s, isPaid: true } : s));

    addNotification(NotificationType.SUBSCRIPTION, 'Payment Successful', `Your payment of ${sub.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} to ${sub.provider} was successful.`, 'services');
    return true;
  };

  const handleAuthorizeTransaction = (transactionId: string) => {
    let authorizedTx: Transaction | undefined;

    setTransactions(prev => prev.map(tx => {
        if (tx.id === transactionId && tx.status === TransactionStatus.IN_TRANSIT) {
            authorizedTx = {
                ...tx,
                status: TransactionStatus.FUNDS_ARRIVED,
                statusTimestamps: {
                    ...tx.statusTimestamps,
                    [TransactionStatus.FUNDS_ARRIVED]: new Date(),
                },
                requiresAuth: false, // Mark as completed
            };
            return authorizedTx;
        }
        return tx;
    }));

    if (authorizedTx) {
        addNotification(
            NotificationType.TRANSACTION,
            'Funds Arrived!',
            `Your transfer to ${authorizedTx.recipient.fullName} has been successfully delivered.`,
            'history'
        );
        const { subject, body } = generateFundsArrivedEmail(authorizedTx, USER_NAME);
        sendTransactionalEmail(USER_EMAIL, subject, body);
    }
  };

  const updateTransactionStatuses = useCallback(() => {
    const newNotifications: Notification[] = [];
    
    setTransactions(currentTransactions => {
      let hasChanged = false;
      const updatedTransactions = currentTransactions.map(tx => {
        if (tx.status === TransactionStatus.FUNDS_ARRIVED) return tx;

        let newStatus: TransactionStatus = tx.status;
        let newTimestamps = { ...tx.statusTimestamps };

        const now = new Date();
        const submittedTime = tx.statusTimestamps[TransactionStatus.SUBMITTED].getTime();
        const timeDiffSeconds = (now.getTime() - submittedTime) / 1000;

        if (tx.status === TransactionStatus.SUBMITTED && timeDiffSeconds > 5 && !tx.statusTimestamps[TransactionStatus.CONVERTING]) {
          newStatus = TransactionStatus.CONVERTING;
          newTimestamps[TransactionStatus.CONVERTING] = now;
          hasChanged = true;
        }

        if (tx.status === TransactionStatus.CONVERTING && timeDiffSeconds > 15 && !tx.statusTimestamps[TransactionStatus.IN_TRANSIT]) {
          newStatus = TransactionStatus.IN_TRANSIT;
          newTimestamps[TransactionStatus.IN_TRANSIT] = now;
          hasChanged = true;

          if (tx.requiresAuth) {
            newNotifications.push({
              id: `notif_auth_${tx.id}`,
              type: NotificationType.SECURITY,
              title: 'Action Required: Authorize Transfer',
              message: `Your transfer to ${tx.recipient.fullName} requires an authorization code to proceed.`,
              timestamp: now,
              read: false,
              linkTo: 'send'
            });
            return { ...tx, status: newStatus, statusTimestamps: newTimestamps };
          }
        }
        
        const arrivalTime = tx.estimatedArrival.getTime();
        if (tx.status === TransactionStatus.IN_TRANSIT && !tx.requiresAuth && now.getTime() >= arrivalTime && !tx.statusTimestamps[TransactionStatus.FUNDS_ARRIVED]) {
            newStatus = TransactionStatus.FUNDS_ARRIVED;
            newTimestamps[TransactionStatus.FUNDS_ARRIVED] = now;
            hasChanged = true;
            newNotifications.push({
                id: `notif_arrival_${tx.id}`,
                type: NotificationType.TRANSACTION,
                title: 'Funds Arrived!',
                message: `Your transfer to ${tx.recipient.fullName} has been successfully delivered.`,
                timestamp: now,
                read: false,
                linkTo: 'history'
            });

            const { subject, body } = generateFundsArrivedEmail(tx, USER_NAME);
            sendTransactionalEmail(USER_EMAIL, subject, body);
        }

        return { ...tx, status: newStatus, statusTimestamps: newTimestamps };
      });

      if (hasChanged) {
        if (newNotifications.length > 0) {
            setNotifications(prev => [...newNotifications, ...prev.filter(p => !newNotifications.find(n => n.id === p.id))]);
        }
        return updatedTransactions;
      }
      return currentTransactions;
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      updateTransactionStatuses();
    }, 2000);

    return () => clearInterval(interval);
  }, [updateTransactionStatuses]);

  const handleUpdateSecuritySettings = (newSettings: Partial<SecuritySettings>) => {
      setSecuritySettings(prev => ({ ...prev, ...newSettings }));
      const [key, value] = Object.entries(newSettings)[0];
      const settingName = key === 'mfaEnabled' ? '2FA' : 'Biometrics';
      addNotification(
          NotificationType.SECURITY,
          `Security Setting Updated`,
          `${settingName} has been ${value ? 'enabled' : 'disabled'}.`,
          'security'
      );
  };
  
  const handleRevokeDevice = (deviceId: string) => {
    setTrustedDevices(prev => prev.filter(d => d.id !== deviceId));
    addNotification(
        NotificationType.SECURITY,
        'Device Access Revoked',
        `Access for a trusted device has been revoked.`,
        'security'
    );
  };
  
  useEffect(() => {
    const root = document.documentElement;
    const theme = THEME_COLORS[platformSettings.theme];
    for (const [key, value] of Object.entries(theme)) {
      // FIX: Cast `value` to string to resolve 'Argument of type 'unknown' is not assignable to parameter of type 'string'' error.
      // This is necessary due to a strict TypeScript configuration for Object.entries.
      root.style.setProperty(`--color-primary-${key}`, value as string);
    }
  }, [platformSettings.theme]);
  
  const resetInactivityTimer = useCallback(() => {
    clearTimeout(inactivityTimerRef.current);
    setShowInactivityModal(false);
    inactivityTimerRef.current = window.setTimeout(() => {
      setShowInactivityModal(true);
    }, INACTIVITY_WARNING_TIMEOUT);
  }, []);

  useEffect(() => {
    if (authStatus === 'loggedIn') {
      const events = ['mousemove', 'keydown', 'mousedown', 'touchstart'];
      events.forEach(event => window.addEventListener(event, resetInactivityTimer));
      resetInactivityTimer();

      return () => {
        events.forEach(event => window.removeEventListener(event, resetInactivityTimer));
        clearTimeout(inactivityTimerRef.current);
      };
    }
  }, [authStatus, resetInactivityTimer]);

  const handleStayLoggedIn = () => {
    setShowInactivityModal(false);
    resetInactivityTimer();
  };
  
  const { cryptoPortfolioValue, portfolioChange24h } = useMemo(() => {
    // A more realistic 24h simulation. It looks at the price change from an earlier point in the simulated history.
    const initialValue = cryptoHoldings.reduce((total, holding) => {
        const asset = INITIAL_CRYPTO_ASSETS.find(a => a.id === holding.assetId);
        // Use the first data point as the "24h ago" price
        const initialPrice = asset?.priceHistory[0] ?? 0;
        return total + (holding.amount * initialPrice);
    }, 0);

    const currentValue = cryptoHoldings.reduce((total, holding) => {
        const asset = cryptoAssets.find(a => a.id === holding.assetId);
        return total + (asset ? holding.amount * asset.price : 0);
    }, 0);

    if (initialValue === 0) return { cryptoPortfolioValue: currentValue, portfolioChange24h: 0 };

    const percentageChange = ((currentValue - initialValue) / initialValue) * 100;
    
    return { cryptoPortfolioValue: currentValue, portfolioChange24h: percentageChange };
  }, [cryptoHoldings, cryptoAssets]);

  const { globalNetWorth, domesticBalance } = useMemo(() => {
      const totalAccountBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
      const domestic = accounts
          .filter(acc => acc.type === AccountType.CHECKING || acc.type === AccountType.SAVINGS)
          .reduce((sum, acc) => sum + acc.balance, 0);
      return {
          globalNetWorth: totalAccountBalance + cryptoPortfolioValue,
          domesticBalance: domestic,
      };
  }, [accounts, cryptoPortfolioValue]);

  const displayedNetWorth = balanceDisplayMode === 'global' ? globalNetWorth : domesticBalance;


  const handleBuyCrypto = (assetId: string, usdAmount: number, assetPrice: number): boolean => {
    const checking = accounts.find(a => a.type === 'Global Checking');
    if (!checking || checking.balance < usdAmount) {
        addNotification(NotificationType.CRYPTO, 'Trade Failed', 'Insufficient funds in your checking account.', 'crypto');
        return false;
    }
    
    setAccounts(prev => prev.map(acc => acc.id === checking.id ? { ...acc, balance: acc.balance - usdAmount } : acc));
    
    const cryptoAmount = usdAmount / assetPrice;
    setCryptoHoldings(prev => {
        const existingHolding = prev.find(h => h.assetId === assetId);
        if (existingHolding) {
            const totalAmount = existingHolding.amount + cryptoAmount;
            const totalCost = (existingHolding.avgBuyPrice * existingHolding.amount) + usdAmount;
            const newAvgPrice = totalCost / totalAmount;
            return prev.map(h => h.assetId === assetId ? { ...h, amount: totalAmount, avgBuyPrice: newAvgPrice } : h);
        } else {
            return [...prev, { assetId, amount: cryptoAmount, avgBuyPrice: assetPrice }];
        }
    });

    addNotification(NotificationType.CRYPTO, 'Trade Successful', `You purchased ${cryptoAmount.toFixed(6)} ${assetId.toUpperCase()}.`, 'crypto');
    return true;
  };
  
  const handleSellCrypto = (assetId: string, cryptoAmount: number, assetPrice: number): boolean => {
    const holding = cryptoHoldings.find(h => h.assetId === assetId);
    if (!holding || holding.amount < cryptoAmount) {
        addNotification(NotificationType.CRYPTO, 'Trade Failed', 'Insufficient asset balance.', 'crypto');
        return false;
    }
    
    const usdAmount = cryptoAmount * assetPrice;
    const checking = accounts.find(a => a.type === 'Global Checking');
    if (!checking) return false;
    setAccounts(prev => prev.map(acc => acc.id === checking.id ? { ...acc, balance: acc.balance + usdAmount } : acc));

    setCryptoHoldings(prev => prev.map(h => h.assetId === assetId ? { ...h, amount: h.amount - cryptoAmount } : h).filter(h => h.amount > 0.000001));

    addNotification(NotificationType.CRYPTO, 'Trade Successful', `You sold ${cryptoAmount.toFixed(6)} ${assetId.toUpperCase()} for ${usdAmount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}.`, 'crypto');
    return true;
  };

  const handleUpdateSpendingLimits = (newLimits: SpendingLimit[]) => {
      setAppleCardDetails(prev => ({...prev, spendingLimits: newLimits}));
      addNotification(NotificationType.CARD, 'Spending Limits Updated', 'Your Apple Card spending limits have been successfully updated.', 'services');
  };
  
  const handleUpdateTransactionCategory = (transactionId: string, newCategory: SpendingCategory) => {
    setAppleCardTransactions(prev => prev.map(tx => tx.id === transactionId ? { ...tx, category: newCategory } : tx));
  };
  
  const handleAddTravelPlan = (country: Country, startDate: Date, endDate: Date) => {
      const newPlan: TravelPlan = {
          id: `travel_${Date.now()}`,
          country,
          startDate,
          endDate,
          status: TravelPlanStatus.UPCOMING
      };
      setTravelPlans(prev => [...prev, newPlan]);
      addNotification(NotificationType.TRAVEL, 'Travel Plan Added', `Your trip to ${country.name} has been registered.`, 'checkin');
  };
  
  const handleAddTask = (text: string, dueDate?: Date) => {
    const newTask: Task = { id: `task_${Date.now()}`, text, completed: false, dueDate, notificationSent: false };
    setTasks(prev => [newTask, ...prev]);
  };
  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t));
  };
  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };
  
  const handleBookFlight = (booking: Omit<FlightBooking, 'id' | 'bookingDate' | 'status'>, sourceAccountId: string): boolean => {
      const sourceAccount = accounts.find(acc => acc.id === sourceAccountId);
      if (!sourceAccount || sourceAccount.balance < booking.totalPrice) {
          addNotification(NotificationType.TRAVEL, 'Booking Failed', 'Insufficient funds to book this flight.', 'flights');
          return false;
      }
      setAccounts(prev => prev.map(acc => acc.id === sourceAccountId ? { ...acc, balance: acc.balance - booking.totalPrice } : acc));
      
      const newBooking: FlightBooking = {
          ...booking,
          id: `book_${Date.now()}`,
          bookingDate: new Date(),
          status: 'Confirmed'
      };
      setFlightBookings(prev => [...prev, newBooking]);
      addNotification(NotificationType.TRAVEL, 'Flight Booked!', `Your flight to ${booking.flight.to.city} is confirmed.`, 'flights');
      return true;
  };
  
  const handlePayUtilityBill = (billId: string, sourceAccountId: string): boolean => {
      const bill = utilityBills.find(b => b.id === billId);
      const sourceAccount = accounts.find(acc => acc.id === sourceAccountId);
      
      if (!bill || !sourceAccount || sourceAccount.balance < bill.amount) {
          addNotification(NotificationType.TRANSACTION, 'Payment Failed', 'Insufficient funds to pay this bill.', 'utilities');
          return false;
      }
      
      setAccounts(prev => prev.map(acc => acc.id === sourceAccountId ? { ...acc, balance: acc.balance - bill.amount } : acc));
      
      setUtilityBills(prev => prev.map(b => b.id === billId ? { ...b, isPaid: true } : b));
      
      const biller = utilityBillers.find(b => b.id === bill.billerId);
      addNotification(NotificationType.TRANSACTION, 'Bill Paid', `Your payment to ${biller?.name} was successful.`, 'utilities');
      return true;
  };

  const handlePasswordChanged = () => {
    addNotification(NotificationType.SECURITY, 'Password Updated', 'Your account password has been changed successfully.');
  };

  const runFinancialAnalysis = useCallback(async () => {
    setIsAnalyzing(true);
    setAnalysisError(false);
    
    // Create a simplified payload to send to the AI
    const financialData = {
      accounts: accounts.map(({ id, type, balance }) => ({ id, type, balance })),
      recentTransactions: transactions.slice(0, 20).map(({ description, type, sendAmount, purpose }) => ({ description, type, sendAmount, purpose })),
      cryptoValue: cryptoPortfolioValue,
      loanApplications: loanApplications.map(({ amount, status }) => ({ amount, status })),
    };
    
    const { analysis, isError } = await getFinancialAnalysis(JSON.stringify(financialData, null, 2));
    
    if (isError) {
      setAnalysisError(true);
    } else {
      setFinancialAnalysis(analysis);
    }
    setIsAnalyzing(false);
  }, [accounts, transactions, cryptoPortfolioValue, loanApplications]);

  const renderContent = () => {
    switch (authStatus) {
      case 'initializing':
        return <OpeningSequence onComplete={() => setAuthStatus('loggedIn')} />;
      case 'intro':
        return <AdvancedFirstPage onComplete={() => setAuthStatus('loggedOut')} />;
      case 'loggedOut':
        // FIX: The onLogin prop was being passed a redundant wrapper function.
        // Since `handleCredentialsSuccess` is defined with a default parameter, it can be
        // passed directly to the `Welcome` component, which simplifies the code and
        // correctly handles calls with or without arguments from downstream components.
        return <Welcome onLogin={handleCredentialsSuccess} />;
      case 'locked':
        return <LoggedOut user={USER_PROFILE} onLogin={handleRelogin} onSwitchUser={() => setAuthStatus('loggedOut')} />
      case 'profileSignIn':
        return <ProfileSignIn user={USER_PROFILE} onEnterDashboard={handleEnterDashboard} />;
      case 'loggedIn':
        const checkingAccount = accounts.find(acc => acc.type === 'Global Checking');
        const currentBalance = checkingAccount ? checkingAccount.balance : 0;
        
        let viewComponent;
        switch (activeView) {
          case 'dashboard':
            viewComponent = <Dashboard accounts={accounts} transactions={transactions} setActiveView={setActiveView} recipients={recipients} createTransaction={createTransaction} cryptoPortfolioValue={cryptoPortfolioValue} portfolioChange24h={portfolioChange24h} travelPlans={travelPlans} totalNetWorth={displayedNetWorth} balanceDisplayMode={balanceDisplayMode} />;
            break;
          case 'send':
            viewComponent = <SendMoneyFlow recipients={recipients} accounts={accounts} createTransaction={createTransaction} transactions={transactions} securitySettings={securitySettings} hapticsEnabled={platformSettings.hapticsEnabled} onAuthorizeTransaction={handleAuthorizeTransaction} />;
            break;
          case 'recipients':
            viewComponent = <Recipients recipients={recipients} addRecipient={addRecipient} onUpdateRecipient={handleUpdateRecipient} />;
            break;
          case 'history':
            viewComponent = <ActivityLog transactions={transactions} />;
            break;
          case 'security':
            viewComponent = <Security transferLimits={transferLimits} onUpdateLimits={setTransferLimits} verificationLevel={verificationLevel} onVerificationComplete={setVerificationLevel} securitySettings={securitySettings} onUpdateSecuritySettings={handleUpdateSecuritySettings} trustedDevices={trustedDevices} onRevokeDevice={handleRevokeDevice} onChangePassword={() => setIsChangePasswordModalOpen(true)} />;
            break;
          case 'cards':
            viewComponent = <CardManagement cards={cards} transactions={INITIAL_CARD_TRANSACTIONS} onToggleFreeze={handleToggleFreeze} onAddCard={addCard} accountBalance={currentBalance} onAddFunds={addFunds} />;
            break;
          case 'insurance':
            viewComponent = <Insurance addNotification={addNotification} />;
            break;
          case 'loans':
            viewComponent = <Loans loanApplications={loanApplications} addLoanApplication={addLoanApplication} addNotification={addNotification} />;
            break;
          case 'support':
            viewComponent = <Support />;
            break;
          case 'accounts':
            viewComponent = <Accounts accounts={accounts} transactions={transactions} verificationLevel={verificationLevel} onUpdateAccountNickname={handleUpdateAccountNickname} />;
            break;
          case 'crypto':
            // FIX: Corrected a typo where the `holdings` prop was passed an undefined variable `holdings`
            // instead of the correct state variable `cryptoHoldings`.
            viewComponent = <CryptoDashboard cryptoAssets={cryptoAssets} setCryptoAssets={setCryptoAssets} holdings={cryptoHoldings} checkingAccount={checkingAccount} onBuy={handleBuyCrypto} onSell={handleSellCrypto} />;
            break;
          case 'services':
            viewComponent = <ServicesDashboard subscriptions={subscriptions} onPaySubscription={handlePaySubscription} appleCardDetails={appleCardDetails} appleCardTransactions={appleCardTransactions} onUpdateSpendingLimits={handleUpdateSpendingLimits} onUpdateTransactionCategory={handleUpdateTransactionCategory} />;
            break;
          case 'checkin':
            viewComponent = <TravelCheckIn travelPlans={travelPlans} addTravelPlan={handleAddTravelPlan} />;
            break;
          case 'platform':
            // FIX: The onUpdateSettings prop was passed the state setter directly, which has an incompatible type.
            // It is now wrapped in a function that correctly handles merging the partial settings with the previous state.
            viewComponent = <PlatformFeatures settings={platformSettings} onUpdateSettings={(newSettings) => setPlatformSettings(prev => ({...prev, ...newSettings}))} />;
            break;
          case 'tasks':
            viewComponent = <Tasks tasks={tasks} addTask={handleAddTask} toggleTask={handleToggleTask} deleteTask={handleDeleteTask} />;
            break;
          case 'flights':
            viewComponent = <Flights bookings={flightBookings} onBookFlight={handleBookFlight} accounts={accounts} setActiveView={setActiveView} />;
            break;
          case 'utilities':
            viewComponent = <Utilities bills={utilityBills} billers={utilityBillers} onPayBill={handlePayUtilityBill} accounts={accounts} setActiveView={setActiveView} />;
            break;
          case 'integrations':
            viewComponent = <Integrations linkedServices={linkedServices} onLinkService={handleLinkService} />;
            break;
          case 'advisor':
            viewComponent = <FinancialAdvisor analysis={financialAnalysis} isAnalyzing={isAnalyzing} analysisError={analysisError} runAnalysis={runFinancialAnalysis} setActiveView={setActiveView} />;
            break;
// FIX: Completed the truncated `default` case and added the rest of the component structure.
          default:
            viewComponent = <Dashboard accounts={accounts} transactions={transactions} setActiveView={setActiveView} recipients={recipients} createTransaction={createTransaction} cryptoPortfolioValue={cryptoPortfolioValue} portfolioChange24h={portfolioChange24h} travelPlans={travelPlans} totalNetWorth={displayedNetWorth} balanceDisplayMode={balanceDisplayMode} />;
            break;
        }
        
        return (
          <>
            <div className={`theme-${platformSettings.theme} font-sans bg-slate-200 text-slate-800`}>
                <Header 
                    activeView={activeView}
                    setActiveView={setActiveView}
                    onLogout={handleInitiateLogout}
                    notifications={notifications}
                    onMarkNotificationsAsRead={markNotificationsAsRead}
                    onNotificationClick={(view: View) => { setActiveView(view) }}
                    balanceDisplayMode={balanceDisplayMode}
                    setBalanceDisplayMode={setBalanceDisplayMode}
                />
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {viewComponent}
                </main>
                <BankingChat />
            </div>
            <DynamicIslandSimulator transaction={transactions.find(t => t.status === 'In Transit' && !t.requiresAuth) || null} />
            {isLogoutModalOpen && <LogoutConfirmationModal onClose={() => setIsLogoutModalOpen(false)} onConfirm={handleConfirmLogout} />}
            {showInactivityModal && <InactivityModal onStayLoggedIn={handleStayLoggedIn} onLogout={handleConfirmLogout} countdownStart={INACTIVITY_MODAL_COUNTDOWN} />}
            {isChangePasswordModalOpen && <ChangePasswordModal onClose={() => setIsChangePasswordModalOpen(false)} onSuccess={handlePasswordChanged} />}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {isLoggingOut ? <LoggingOut onComplete={handleFinalizeLogout} /> : renderContent()}
    </>
  );
}

// FIX: Added the missing default export to resolve the import error in index.tsx.
export default App;