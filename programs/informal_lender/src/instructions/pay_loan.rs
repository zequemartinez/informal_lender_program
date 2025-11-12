use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
#[instruction(
	loan_index: u64,
	amount: u128,
)]
pub struct PayLoan<'info> {
	#[account(
		mut,
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		mut,
		seeds = [
			b"loan",
			client.key().as_ref(),
			loan_index.to_le_bytes().as_ref(),
		],
		bump,
	)]
	pub loan: Account<'info, Loan>,

	pub client: Signer<'info>,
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
pub fn handler(
	ctx: Context<PayLoan>,
	loan_index: u64,
	amount: u128,
) -> Result<()> {
    // Implement your business logic here...
	
	Ok(())
}
