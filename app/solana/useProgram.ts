import { AnchorProvider } from "@coral-xyz/anchor";
import {
  Keypair,
  PublicKey,
  type AccountMeta,
  type TransactionInstruction,
  type TransactionSignature,
} from "@solana/web3.js";
import { useCallback, useState, useEffect } from "react";
import { useConnection } from "@solana/wallet-adapter-react";
import * as programClient from "~/solana/client";

// Props interface for the useProgram hook
export interface UseProgramProps {
  // Optional override for the VITE_SOLANA_PROGRAM_ID env var
  programId?: string;
}

// Error structure returned from sendAndConfirmTx if transaction fails
type SendAndConfirmTxError = {
  message: string;
  logs: string[];
  stack: string | undefined;
};

// Result structure returned from sendAndConfirmTx
type SendAndConfirmTxResult = {
  // Signature of successful transaction
  signature?: string;

  // Error details if transaction fails
  error?: SendAndConfirmTxError;
};

// Helper function to send and confirm a transaction, with error handling
const sendAndConfirmTx = async (
  fn: () => Promise<TransactionSignature>,
): Promise<SendAndConfirmTxResult> => {
  try {
    const signature = await fn();
    return {
      signature,
    };
  } catch (e: any) {
    let message = `An unknown error occurred: ${e}`;
    let logs = [];
    let stack = "";

    if ("logs" in e && e.logs instanceof Array) {
      logs = e.logs;
    }

    if ("stack" in e) {
      stack = e.stack;
    }

    if ("message" in e) {
      message = e.message;
    }

    return {
      error: {
        logs,
        stack,
        message,
      },
    };
  }
};

const useProgram = (props?: UseProgramProps | undefined) => {
  const [programId, setProgramId] = useState<PublicKey|undefined>(undefined)
  const { connection } = useConnection();

  useEffect(() => {
    let prgId = import.meta.env.VITE_SOLANA_PROGRAM_ID as string | undefined;

    if (props?.programId) {
      prgId = props.programId;
    }

    if (!prgId) {
      throw new Error(
        "the program id must be provided either by the useProgram props or the env var VITE_SOLANA_PROGRAM_ID",
      );
    }

    const pid = new PublicKey(prgId)
    setProgramId(pid)
    programClient.initializeClient(pid, new AnchorProvider(connection));
  }, [props?.programId, connection.rpcEndpoint]);

  /**
   * Initialize the singleton Broker account with initial parameters
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` broker: {@link Broker} 
   * 2. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
   * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
   *
   * Data:
   * - initial_capital: {@link BigInt} Starting SOL balance
   * - fee_percentage: {@link number} Fee percentage for each loan
   *
   * @returns {@link TransactionInstruction}
   */
  const createBroker = useCallback(programClient.createBroker, [])

  /**
   * Initialize the singleton Broker account with initial parameters
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` broker: {@link Broker} 
   * 2. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
   * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
   *
   * Data:
   * - initial_capital: {@link BigInt} Starting SOL balance
   * - fee_percentage: {@link number} Fee percentage for each loan
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const createBrokerSendAndConfirm = useCallback(async (
    args: Omit<programClient.CreateBrokerArgs, "feePayer" | "delegate"> & {
    signers: {
        feePayer: Keypair,
        delegate: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.createBrokerSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Add additional SOL to the broker's capital
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` broker: {@link Broker} 
   * 2. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
   *
   * Data:
   * - amount: {@link BigInt} Amount of SOL to add
   *
   * @returns {@link TransactionInstruction}
   */
  const addCapitalToBroker = useCallback(programClient.addCapitalToBroker, [])

  /**
   * Add additional SOL to the broker's capital
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` broker: {@link Broker} 
   * 2. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
   *
   * Data:
   * - amount: {@link BigInt} Amount of SOL to add
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const addCapitalToBrokerSendAndConfirm = useCallback(async (
    args: Omit<programClient.AddCapitalToBrokerArgs, "feePayer" | "delegate"> & {
    signers: {
        feePayer: Keypair,
        delegate: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.addCapitalToBrokerSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Create a new loan account for a client
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` loan: {@link Loan} 
   * 2. `[signer]` client: {@link PublicKey} The client requesting the loan
   * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
   *
   * Data:
   * - kyc_url: {@link string} KYC verification URL
   * - amount: {@link BigInt} Requested loan amount
   * - loan_index: {@link BigInt} Unique identifier for this loan
   *
   * @returns {@link TransactionInstruction}
   */
  const requestLoan = useCallback(programClient.requestLoan, [])

  /**
   * Create a new loan account for a client
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` loan: {@link Loan} 
   * 2. `[signer]` client: {@link PublicKey} The client requesting the loan
   * 3. `[]` system_program: {@link PublicKey} Auto-generated, for account initialization
   *
   * Data:
   * - kyc_url: {@link string} KYC verification URL
   * - amount: {@link BigInt} Requested loan amount
   * - loan_index: {@link BigInt} Unique identifier for this loan
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const requestLoanSendAndConfirm = useCallback(async (
    args: Omit<programClient.RequestLoanArgs, "feePayer" | "client"> & {
    signers: {
        feePayer: Keypair,
        client: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.requestLoanSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Approve a pending loan and transfer funds from broker to client
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` broker: {@link Broker} 
   * 2. `[writable]` loan: {@link Loan} 
   * 3. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
   * 4. `[]` client: {@link PublicKey} The client who requested this loan
   *
   * Data:
   * - loan_index: {@link BigInt} Index of loan to approve
   *
   * @returns {@link TransactionInstruction}
   */
  const approveLoan = useCallback(programClient.approveLoan, [])

  /**
   * Approve a pending loan and transfer funds from broker to client
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` broker: {@link Broker} 
   * 2. `[writable]` loan: {@link Loan} 
   * 3. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
   * 4. `[]` client: {@link PublicKey} The client who requested this loan
   *
   * Data:
   * - loan_index: {@link BigInt} Index of loan to approve
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const approveLoanSendAndConfirm = useCallback(async (
    args: Omit<programClient.ApproveLoanArgs, "feePayer" | "delegate"> & {
    signers: {
        feePayer: Keypair,
        delegate: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.approveLoanSendAndConfirm(args, remainingAccounts)), [])

  /**
   * Process client repayment of loan amount
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` loan: {@link Loan} 
   * 2. `[signer]` client: {@link PublicKey} The client repaying the loan
   *
   * Data:
   * - loan_index: {@link BigInt} Index of loan to repay
   * - amount: {@link BigInt} Amount to repay
   *
   * @returns {@link TransactionInstruction}
   */
  const payLoan = useCallback(programClient.payLoan, [])

  /**
   * Process client repayment of loan amount
   *
   * Accounts:
   * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
   * 1. `[writable]` loan: {@link Loan} 
   * 2. `[signer]` client: {@link PublicKey} The client repaying the loan
   *
   * Data:
   * - loan_index: {@link BigInt} Index of loan to repay
   * - amount: {@link BigInt} Amount to repay
   *
   * @returns {@link SendAndConfirmTxResult}
   */
  const payLoanSendAndConfirm = useCallback(async (
    args: Omit<programClient.PayLoanArgs, "feePayer" | "client"> & {
    signers: {
        feePayer: Keypair,
        client: Keypair,
    }}, 
    remainingAccounts: Array<AccountMeta> = []
  ): Promise<SendAndConfirmTxResult> => sendAndConfirmTx(() => programClient.payLoanSendAndConfirm(args, remainingAccounts)), [])


  const getBroker = useCallback(programClient.getBroker, [])
  const getLoan = useCallback(programClient.getLoan, [])

  const deriveBroker = useCallback(programClient.deriveBrokerPDA,[])
  const deriveLoan = useCallback(programClient.deriveLoanPDA,[])

  return {
	programId,
    createBroker,
    createBrokerSendAndConfirm,
    addCapitalToBroker,
    addCapitalToBrokerSendAndConfirm,
    requestLoan,
    requestLoanSendAndConfirm,
    approveLoan,
    approveLoanSendAndConfirm,
    payLoan,
    payLoanSendAndConfirm,
    getBroker,
    getLoan,
    deriveBroker,
    deriveLoan,
  };
};

export { useProgram };