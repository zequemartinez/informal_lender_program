
use anchor_lang::prelude::*;

#[account]
pub struct Broker {
	pub delegate: Pubkey,
	pub capital: u128,
	pub revenue: u128,
	pub fee_percentage: u8,
}
