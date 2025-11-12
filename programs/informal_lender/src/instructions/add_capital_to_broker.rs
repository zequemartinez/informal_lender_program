use crate::*;
use anchor_lang::prelude::*;
use std::str::FromStr;

#[derive(Accounts)]
#[instruction(
	amount: u128,
)]
pub struct AddCapitalToBroker<'info> {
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

	pub delegate: Signer<'info>,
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
pub fn handler(
	ctx: Context<AddCapitalToBroker>,
	amount: u128,
) -> Result<()> {
    // Implement your business logic here...
	
	Ok(())
}
