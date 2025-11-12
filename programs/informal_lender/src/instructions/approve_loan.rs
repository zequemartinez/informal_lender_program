use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
#[instruction(
	loan_index: u64,
)]
pub struct ApproveLoan<'info> {
	#[account(
		mut,
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		mut,
		seeds = [
			b"broker",
		],
		bump,
	)]
	pub broker: Account<'info, Broker>,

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

	pub delegate: Signer<'info>,

	/// CHECK: implement manual checks if needed
	pub client: UncheckedAccount<'info>,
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
pub fn handler(
	ctx: Context<ApproveLoan>,
	loan_index: u64,
) -> Result<()> {
    // Implement your business logic here...
	
	Ok(())
}
