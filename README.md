# TruthChain: Decentralized Anti-Fake News Platform

TruthChain is a blockchain-based platform designed to combat the spread of fake news by leveraging decentralized voting, staking, and a reputation system. Built with Ethereum smart contracts, React, and an IPFS-like mock backend, it ensures transparency, immutability, and community-driven truth verification.

## Architecture & Tech Stack

The project is structured into three main components:

1. **Smart Contracts (`/contracts`)**
   - **Solidity (^0.8.24)**: Core logic for the platform.
   - **NewsStorage.sol**: Handles storing the hash and metadata of news articles.
   - **TruthToken.sol**: ERC20 token used for staking and rewarding users.
   - **Voting.sol**: Manages the voting logic, staking mechanics, and reputation adjustments based on whether voters align with the consensus.
   - **Hardhat**: Development environment for compiling, testing, and deploying contracts.

2. **Frontend UI (`/client`)**
   - **React 19 & Vite**: Fast, modern frontend framework.
   - **Ethers.js (^6.16.0)**: Integrates the frontend with the deployed smart contracts.
   - **Lucide React**: Icon library for a clean UI.
   - **React Router**: Client-side routing.

3. **Backend Server (`/server`)**
   - **Express.js & Multer**: Handles mock IPFS functionalities (file uploads and metadata storage) off-chain before anchoring hashes on-chain.

## Prerequisites

- **Node.js** (v18+ recommended)
- **Git**

## Quick Start (One-Click Run)

For Windows users, you can start the entire platform (Blockchain, Contracts, Backend, and Frontend) using the provided batch script:

```bat
run.bat
```

This script will:
1. Spin up a local Hardhat node.
2. Deploy the smart contracts to the local network.
3. Start the Express backend server (IPFS mock).
4. Launch the Vite React frontend (typically available at `http://localhost:5173`).

## Manual Setup

If you prefer to start the services manually or are not on Windows:

### 1. Install Dependencies
Run `npm install` in the root, `client`, and `server` directories (if package.json exists there):
```bash
npm install
cd client && npm install
cd ../server && npm install
cd ..
```

### 2. Start Local Blockchain
```bash
npx hardhat node
```

### 3. Deploy Contracts
In a new terminal window:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

### 4. Start Backend Server
In a new terminal window:
```bash
cd server
node index.js
```

### 5. Start Frontend
In a new terminal window:
```bash
cd client
npm run dev
```

## Testing

To run the smart contract test suite:
```bash
npx hardhat test
```

## License

ISC License
