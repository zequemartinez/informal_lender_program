import BN from "bn.js";
import {
  AnchorProvider,
  type IdlAccounts,
  Program,
  web3,
} from "@coral-xyz/anchor";
import { MethodsBuilder } from "@coral-xyz/anchor/dist/cjs/program/namespace/methods";
import type { InformalLender } from "../../../target/types/informal_lender";
import idl from "../../../target/idl/informal_lender.json";
import * as pda from "./pda";



let _program: Program<InformalLender>;


export const initializeClient = (
    programId: web3.PublicKey,
    anchorProvider = AnchorProvider.env(),
) => {
    _program = new Program<InformalLender>(
        idl as InformalLender,
        anchorProvider,
    );


};

export type CreateBrokerArgs = {
  feePayer: web3.PublicKey;
  delegate: web3.PublicKey;
  initialCapital: bigint;
  feePercentage: number;
};

/**
 * ### Returns a {@link MethodsBuilder}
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
 */
export const createBrokerBuilder = (
	args: CreateBrokerArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<InformalLender, never> => {
  const [brokerPubkey] = pda.deriveBrokerPDA(_program.programId);

  return _program
    .methods
    .createBroker(
      new BN(args.initialCapital.toString()),
      args.feePercentage,
    )
    .accountsStrict({
      feePayer: args.feePayer,
      broker: brokerPubkey,
      delegate: args.delegate,
      systemProgram: new web3.PublicKey("11111111111111111111111111111111"),
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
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
 */
export const createBroker = (
	args: CreateBrokerArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    createBrokerBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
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
 */
export const createBrokerSendAndConfirm = async (
  args: Omit<CreateBrokerArgs, "feePayer" | "delegate"> & {
    signers: {
      feePayer: web3.Signer,
      delegate: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return createBrokerBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      delegate: args.signers.delegate.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.delegate])
    .rpc();
}

export type AddCapitalToBrokerArgs = {
  feePayer: web3.PublicKey;
  delegate: web3.PublicKey;
  amount: bigint;
};

/**
 * ### Returns a {@link MethodsBuilder}
 * Add additional SOL to the broker's capital
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` broker: {@link Broker} 
 * 2. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
 *
 * Data:
 * - amount: {@link BigInt} Amount of SOL to add
 */
export const addCapitalToBrokerBuilder = (
	args: AddCapitalToBrokerArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<InformalLender, never> => {
  const [brokerPubkey] = pda.deriveBrokerPDA(_program.programId);

  return _program
    .methods
    .addCapitalToBroker(
      new BN(args.amount.toString()),
    )
    .accountsStrict({
      feePayer: args.feePayer,
      broker: brokerPubkey,
      delegate: args.delegate,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
 * Add additional SOL to the broker's capital
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` broker: {@link Broker} 
 * 2. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
 *
 * Data:
 * - amount: {@link BigInt} Amount of SOL to add
 */
export const addCapitalToBroker = (
	args: AddCapitalToBrokerArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    addCapitalToBrokerBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
 * Add additional SOL to the broker's capital
 *
 * Accounts:
 * 0. `[writable, signer]` fee_payer: {@link PublicKey} 
 * 1. `[writable]` broker: {@link Broker} 
 * 2. `[signer]` delegate: {@link PublicKey} Authorized account for broker operations
 *
 * Data:
 * - amount: {@link BigInt} Amount of SOL to add
 */
export const addCapitalToBrokerSendAndConfirm = async (
  args: Omit<AddCapitalToBrokerArgs, "feePayer" | "delegate"> & {
    signers: {
      feePayer: web3.Signer,
      delegate: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return addCapitalToBrokerBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      delegate: args.signers.delegate.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.delegate])
    .rpc();
}

export type RequestLoanArgs = {
  feePayer: web3.PublicKey;
  client: web3.PublicKey;
  kycUrl: string;
  amount: bigint;
  loanIndex: bigint;
};

/**
 * ### Returns a {@link MethodsBuilder}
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
 */
export const requestLoanBuilder = (
	args: RequestLoanArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<InformalLender, never> => {
    const [loanPubkey] = pda.deriveLoanPDA({
        client: args.client,
        index: args.loanIndex,
    }, _program.programId);

  return _program
    .methods
    .requestLoan(
      args.kycUrl,
      new BN(args.amount.toString()),
      new BN(args.loanIndex.toString()),
    )
    .accountsStrict({
      feePayer: args.feePayer,
      loan: loanPubkey,
      client: args.client,
      systemProgram: new web3.PublicKey("11111111111111111111111111111111"),
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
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
 */
export const requestLoan = (
	args: RequestLoanArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    requestLoanBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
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
 */
export const requestLoanSendAndConfirm = async (
  args: Omit<RequestLoanArgs, "feePayer" | "client"> & {
    signers: {
      feePayer: web3.Signer,
      client: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return requestLoanBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      client: args.signers.client.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.client])
    .rpc();
}

export type ApproveLoanArgs = {
  feePayer: web3.PublicKey;
  delegate: web3.PublicKey;
  client: web3.PublicKey;
  loanIndex: bigint;
};

/**
 * ### Returns a {@link MethodsBuilder}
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
 */
export const approveLoanBuilder = (
	args: ApproveLoanArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<InformalLender, never> => {
  const [brokerPubkey] = pda.deriveBrokerPDA(_program.programId);
    const [loanPubkey] = pda.deriveLoanPDA({
        client: args.client,
        index: args.loanIndex,
    }, _program.programId);

  return _program
    .methods
    .approveLoan(
      new BN(args.loanIndex.toString()),
    )
    .accountsStrict({
      feePayer: args.feePayer,
      broker: brokerPubkey,
      loan: loanPubkey,
      delegate: args.delegate,
      client: args.client,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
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
 */
export const approveLoan = (
	args: ApproveLoanArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    approveLoanBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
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
 */
export const approveLoanSendAndConfirm = async (
  args: Omit<ApproveLoanArgs, "feePayer" | "delegate"> & {
    signers: {
      feePayer: web3.Signer,
      delegate: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return approveLoanBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      delegate: args.signers.delegate.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.delegate])
    .rpc();
}

export type PayLoanArgs = {
  feePayer: web3.PublicKey;
  client: web3.PublicKey;
  loanIndex: bigint;
  amount: bigint;
};

/**
 * ### Returns a {@link MethodsBuilder}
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
 */
export const payLoanBuilder = (
	args: PayLoanArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): MethodsBuilder<InformalLender, never> => {
    const [loanPubkey] = pda.deriveLoanPDA({
        client: args.client,
        index: args.loanIndex,
    }, _program.programId);

  return _program
    .methods
    .payLoan(
      new BN(args.loanIndex.toString()),
      new BN(args.amount.toString()),
    )
    .accountsStrict({
      feePayer: args.feePayer,
      loan: loanPubkey,
      client: args.client,
    })
    .remainingAccounts(remainingAccounts);
};

/**
 * ### Returns a {@link web3.TransactionInstruction}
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
 */
export const payLoan = (
	args: PayLoanArgs,
	remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionInstruction> =>
    payLoanBuilder(args, remainingAccounts).instruction();

/**
 * ### Returns a {@link web3.TransactionSignature}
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
 */
export const payLoanSendAndConfirm = async (
  args: Omit<PayLoanArgs, "feePayer" | "client"> & {
    signers: {
      feePayer: web3.Signer,
      client: web3.Signer,
    },
  },
  remainingAccounts: Array<web3.AccountMeta> = [],
): Promise<web3.TransactionSignature> => {
  const preInstructions: Array<web3.TransactionInstruction> = [];


  return payLoanBuilder({
      ...args,
      feePayer: args.signers.feePayer.publicKey,
      client: args.signers.client.publicKey,
    }, remainingAccounts)
    .preInstructions(preInstructions)
    .signers([args.signers.feePayer, args.signers.client])
    .rpc();
}

// Getters

export const getBroker = (
    publicKey: web3.PublicKey,
    commitment?: web3.Commitment
): Promise<IdlAccounts<InformalLender>["broker"]> => _program.account.broker.fetch(publicKey, commitment);

export const getLoan = (
    publicKey: web3.PublicKey,
    commitment?: web3.Commitment
): Promise<IdlAccounts<InformalLender>["loan"]> => _program.account.loan.fetch(publicKey, commitment);
