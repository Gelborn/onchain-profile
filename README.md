# On-Chain Profile (Hardhat + Solidity)

A minimal, production-style smart contract project that stores simple user profiles **directly on-chain**.
This repo includes: contract source, deployment scripts, seeding script, and local read utilities.

---

## Features

* Stores a profile (`name`, `bio`, `twitter`) per wallet address
* Users update only their own profile
* Public, permissionless, and fully on-chain
* Includes deployment + seed scripts for easy reproducibility

---

## Stack

* **Solidity** (`0.8.x`)
* **Hardhat**
* **ethers.js v6**
* **Sepolia Testnet**
* **dotenv**

---

## Project Structure

```
onchain-profile/
│
├── contracts/
│   └── OnChainProfile.sol
│
├── scripts/
│   ├── showDeployer.js      # prints deployer address
│   ├── deploy.js            # deploys contract to Sepolia
│   ├── seedProfile.js       # seeds initial profile data
│   └── readProfile.js       # reads profile on-chain
│
├── .env                     # RPC + private key + contract address
├── hardhat.config.js
└── README.md
```

---

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env`:

```env
SEPOLIA_RPC_URL=https://<your-rpc>
SEPOLIA_PRIVATE_KEY=0x<your-private-key>
PROFILE_CONTRACT_ADDRESS=
```

> ⚠️ Never commit private keys.

3. Compile:

```bash
npx hardhat compile
```

---

## Deployment Flow

1️⃣ **Show deployer address** (fund via faucet):

```bash
npx hardhat run scripts/showDeployer.js --network sepolia
```

2️⃣ **Deploy** and copy printed address into `.env`:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

3️⃣ **Seed initial profile data**:

```bash
npx hardhat run scripts/seedProfile.js --network sepolia
```

4️⃣ **Read profile values**:

```bash
npx hardhat run scripts/readProfile.js --network sepolia
```

---

## Integrating With Other Projects

Only **three** things are required elsewhere:

* Contract address (`PROFILE_CONTRACT_ADDRESS`)
* RPC URL
* ABI from:

  ```
  artifacts/contracts/OnChainProfile.sol/OnChainProfile.json
  ```

Then instantiate using `ethers.JsonRpcProvider` and call:

```ts
contract.getProfile(address)
```

---

## Notes

* No Hardhat logic is needed in external repos — only ABI & address.
* Can be extended with avatars, ENS, social graph, or signature-based writes.
* Safe to reuse as a boilerplate for web3 assessments.
