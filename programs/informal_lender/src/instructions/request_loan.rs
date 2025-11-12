use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
#[instruction(
	kyc_url: String,
	amount: u128,
	loan_index: u64,
)]
pub struct RequestLoan<'info> {
	#[account(
		mut,
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		init,
		space=189,
		payer=fee_payer,
		seeds = [
			b"loan",
			client.key().as_ref(),
			loan_index.to_le_bytes().as_ref(),
		],
		bump,
	)]
	pub loan: Account<'info, Loan>,

	pub client: Signer<'info>,

	pub system_program: Program<'info, System>,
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
pub fn handler(
	ctx: Context<RequestLoan>,
	kyc_url: String,
	amount: u128,
	loan_index: u64,
) -> Result<()> {
    // Implement your business logic here...
	
	Ok(())
}
