use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
#[instruction(
	initial_capital: u128,
	fee_percentage: u8,
)]
pub struct CreateBroker<'info> {
	#[account(
		mut,
	)]
	pub fee_payer: Signer<'info>,

	#[account(
		init,
		space=73,
		payer=fee_payer,
		seeds = [
			b"broker",
		],
		bump,
	)]
	pub broker: Account<'info, Broker>,

	pub delegate: Signer<'info>,

	pub system_program: Program<'info, System>,
}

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
pub fn handler(
	ctx: Context<CreateBroker>,
	initial_capital: u128,
	fee_percentage: u8,
) -> Result<()> {
    // Implement your business logic here...
	
	Ok(())
}
