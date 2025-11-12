
use anchor_lang::prelude::*;

#[account]
pub struct Loan {
	pub client: Pubkey,
	pub amount: u128,
	pub fee: u128,
	pub paid: u128,
	pub kyc_url: String,
	pub approved: bool,
}
