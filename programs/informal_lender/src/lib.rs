
pub mod constants;
pub mod error;
pub mod instructions;
pub mod state;

use anchor_lang::prelude::*;
use std::str::FromStr;

pub use constants::*;
pub use instructions::*;
pub use state::*;
pub use error::*;

declare_id!("E1KnmfU1heJaf6Df2fEbQU7rpgdswCFErdibgY1gTQzx");

#[program]
pub mod informal_lender {
    use super::*;

/// Initialize the singleton Broker account with initial parameters
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` broker: [Broker] 
/// 2. `[signer]` delegate: [AccountInfo] Authorized account for broker operations
/// 3. `[]` system_program: [AccountInfo] Auto-generated, for account initialization
///
/// Data:
/// - initial_capital: [u128] Starting SOL balance
/// - fee_percentage: [u8] Fee percentage for each loan
	pub fn create_broker(ctx: Context<CreateBroker>, initial_capital: u128, fee_percentage: u8) -> Result<()> {
		create_broker::handler(ctx, initial_capital, fee_percentage)
	}

/// Add additional SOL to the broker's capital
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` broker: [Broker] 
/// 2. `[signer]` delegate: [AccountInfo] Authorized account for broker operations
///
/// Data:
/// - amount: [u128] Amount of SOL to add
	pub fn add_capital_to_broker(ctx: Context<AddCapitalToBroker>, amount: u128) -> Result<()> {
		add_capital_to_broker::handler(ctx, amount)
	}

/// Create a new loan account for a client
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` loan: [Loan] 
/// 2. `[signer]` client: [AccountInfo] The client requesting the loan
/// 3. `[]` system_program: [AccountInfo] Auto-generated, for account initialization
///
/// Data:
/// - kyc_url: [String] KYC verification URL
/// - amount: [u128] Requested loan amount
/// - loan_index: [u64] Unique identifier for this loan
	pub fn request_loan(ctx: Context<RequestLoan>, kyc_url: String, amount: u128, loan_index: u64) -> Result<()> {
		request_loan::handler(ctx, kyc_url, amount, loan_index)
	}

/// Approve a pending loan and transfer funds from broker to client
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` broker: [Broker] 
/// 2. `[writable]` loan: [Loan] 
/// 3. `[signer]` delegate: [AccountInfo] Authorized account for broker operations
/// 4. `[]` client: [AccountInfo] The client who requested this loan
///
/// Data:
/// - loan_index: [u64] Index of loan to approve
	pub fn approve_loan(ctx: Context<ApproveLoan>, loan_index: u64) -> Result<()> {
		approve_loan::handler(ctx, loan_index)
	}

/// Process client repayment of loan amount
///
/// Accounts:
/// 0. `[writable, signer]` fee_payer: [AccountInfo] 
/// 1. `[writable]` loan: [Loan] 
/// 2. `[signer]` client: [AccountInfo] The client repaying the loan
///
/// Data:
/// - loan_index: [u64] Index of loan to repay
/// - amount: [u128] Amount to repay
	pub fn pay_loan(ctx: Context<PayLoan>, loan_index: u64, amount: u128) -> Result<()> {
		pay_loan::handler(ctx, loan_index, amount)
	}



}
