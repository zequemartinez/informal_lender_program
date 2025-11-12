import {PublicKey} from "@solana/web3.js";
import BN from "bn.js";

export const deriveBrokerPDA = (programId: PublicKey): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [
            Buffer.from("broker"),
        ],
        programId,
    )
};

export type LoanSeeds = {
    client: PublicKey, 
    index: bigint, 
};

export const deriveLoanPDA = (
    seeds: LoanSeeds,
    programId: PublicKey
): [PublicKey, number] => {
    return PublicKey.findProgramAddressSync(
        [
            Buffer.from("loan"),
            seeds.client.toBuffer(),
            Buffer.from(Buffer.from(new BN(seeds.index.toString()).toArray("le", 8))),
        ],
        programId,
    )
};

