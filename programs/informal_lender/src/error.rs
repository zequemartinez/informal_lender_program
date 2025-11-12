

use anchor_lang::prelude::*;

#[error_code]
pub enum InformalLenderError {
	#[msg("Broker account already exists")]
	BrokerAlreadyExists,
	#[msg("Insufficient capital in broker")]
	InsufficientCapital,
	#[msg("Invalid signer for this operation")]
	InvalidSigner,
	#[msg("Loan not found")]
	LoanNotFound,
	#[msg("Invalid loan state for this operation")]
	InvalidLoanState,
	#[msg("Amount overflow detected")]
	AmountOverflow,
}
