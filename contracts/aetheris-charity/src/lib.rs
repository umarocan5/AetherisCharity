#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env, String};

#[contracttype]
#[derive(Clone, Debug)]
pub struct DonationRecord {
    pub donor: Address,
    pub project_name: String,
    pub amount: u64,
    pub timestamp: u64,
}

#[contracttype]
pub enum DataKey {
    Donation(Address),
}

#[contract]
pub struct AetherisCharity;

#[contractimpl]
impl AetherisCharity {
    pub fn register_donation(env: Env, donor: Address, amount: u64, project_name: String) {
        donor.require_auth();

        let record = DonationRecord {
            donor: donor.clone(),
            project_name,
            amount,
            timestamp: env.ledger().timestamp(),
        };

        env.storage().instance().set(&DataKey::Donation(donor.clone()), &record);
        env.storage().instance().extend_ttl(17280, 120960);

        env.events().publish((symbol_short!("donate"), donor), amount);
    }

    pub fn get_donation(env: Env, donor: Address) -> Option<DonationRecord> {
        env.storage().instance().get(&DataKey::Donation(donor))
    }
}
