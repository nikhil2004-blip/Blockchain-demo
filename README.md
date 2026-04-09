# 🏆 BET YOUR FRIEND — Complete Demo & Presentation Guide

---

## 📌 Project Overview

**Bet Your Friend** is a decentralized application (dApp) that allows two people to create, accept, and settle bets using cryptocurrency — all without a middleman. The money is held securely by a **smart contract** on the blockchain, ensuring neither party can cheat or run away with the funds.

### The Problem We Solve
> *"Hey, I bet you can't do 50 pushups!"*
> *"Okay, bet! But who holds the money?"*

In the real world, bets between friends rely on **trust**. Someone has to hold the cash, and there's no guarantee they'll pay up. Our app replaces that trust with **code** — a smart contract that automatically holds, verifies, and releases the funds.

### How It Works (In Simple Terms)

```
┌──────────────┐         ┌─────────────────┐         ┌──────────────┐
│   Player A   │──────▶  │  Smart Contract  │  ◀──────│   Player B   │
│  (Creator)   │  1 ETH  │    (The Bank)    │  1 ETH  │  (Opponent)  │
└──────────────┘         │                  │         └──────────────┘
                         │  Total Pot: 2 ETH│
                         │                  │
                         │  Both vote on    │
                         │  who won...      │
                         │                  │
                         │  Winner gets     │
                         │  2 ETH auto-paid │
                         └─────────────────┘
```

1. **Player A** creates a challenge and deposits ETH (e.g., 1 ETH).
2. **Player B** accepts the challenge and deposits the same amount.
3. The pot (2 ETH) is now **locked** in the smart contract — nobody can touch it.
4. After the challenge is completed, both players submit proof and vote on who won.
5. When both votes agree, the smart contract **automatically** pays the winner the entire pot.

---

## 🧱 Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Smart Contract** | Solidity + Hardhat | The backend "brain" — handles money, rules, and payouts |
| **Blockchain** | Ethereum (Local Hardhat Node) | The decentralized database that stores all transactions |
| **Frontend** | Next.js + React | The website UI that users interact with |
| **Wallet** | MetaMask | The browser extension that manages crypto accounts |
| **Web3 Library** | Ethers.js | Connects the frontend to the blockchain |
| **Styling** | Tailwind CSS | Premium dark-mode UI with glassmorphism effects |

---

## 🏗️ Architecture Explained

### Smart Contract (`contracts/BetYourFriend.sol`)

The smart contract is deployed **once** and lives permanently on the blockchain. It has these core functions:

| Function | What It Does | Who Can Call It |
|----------|-------------|-----------------|
| `createChallenge(opponent, description)` | Creates a new bet and locks the creator's ETH | Anyone (becomes the Creator) |
| `acceptChallenge(challengeId)` | Opponent matches the bet amount, locking it in escrow | Only the designated opponent |
| `submitProof(challengeId, proof)` | Submits evidence (a text link) that the challenge was completed | Creator or Opponent |
| `voteWinner(challengeId, winner)` | Each player votes on who they think won | Creator or Opponent |
| `nextChallengeId` | Returns how many challenges exist (used to list them) | Anyone (read-only) |
| `challenges(id)` | Returns all details of a specific challenge | Anyone (read-only) |

**Key Security Features:**
- Money can **only** be released when **both** players agree on the winner.
- The contract **cannot** be modified after deployment — the rules are permanent.
- All transactions are **public and auditable** on the blockchain.

### Frontend Pages

| Page | URL | Purpose |
|------|-----|---------|
| **Home** | `/` | Landing page with wallet connection |
| **Create Challenge** | `/create` | Form to create a new bet |
| **My Bets** | `/challenges` | List of all challenges on the blockchain |
| **Challenge Detail** | `/challenges/[id]` | Full details, accept, proof, vote, and payout |

---

## 🚀 Step-by-Step Demo Instructions

### Prerequisites
- **Node.js** installed (v18+)
- **MetaMask** Chrome extension installed
- **Chrome** browser

---

### PHASE 1: Start the Local Blockchain

Open **Terminal 1** in VS Code (or any terminal):

```bash
npx hardhat node
```

**What this does:** Launches a local Ethereum blockchain on your computer at `http://127.0.0.1:8545`. It creates **20 test accounts**, each preloaded with **10,000 ETH** (fake money for testing).

**What you'll see:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Private Key: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
Private Key: 0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
```

> [!IMPORTANT]
> **Keep this terminal running!** If you close it, the blockchain shuts down and all data is lost.

#### Step 1.2: Deploy the Smart Contract

Open **Terminal 2** (keep Terminal 1 running):

```bash
npx hardhat run scripts/deploy.js --network localhost
```

**What this does:** Compiles the Solidity smart contract and deploys it to the local blockchain. The contract gets a permanent address.

**What you'll see:**
```
Deploying BetYourFriend contract...
BetYourFriend deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3
```

> [!NOTE]
> The contract address `0x5FbDB2315678afecb367f032d93F642f64180aa3` is already saved in the code (`src/utils/constants.js`). On a fresh Hardhat node, the first deployed contract always gets this same address.

#### Step 1.3: Start the Website

In the same **Terminal 2**:

```bash
npm run dev
```

**What this does:** Starts the Next.js development server at `http://localhost:3000`.

**What you'll see:**
```
▲ Next.js 14.2.5
- Local: http://localhost:3000
✓ Ready
```

---

### PHASE 2: Configure MetaMask

#### Step 2.1: Add the Hardhat Network to MetaMask

1. Open **MetaMask** in Chrome (click the fox icon).
2. Click the **network dropdown** at the top left (it probably says "Ethereum Mainnet").
3. Click **"Add a custom network"** (or **Settings → Networks → Add Network**).
4. Fill in these details:

| Field | Value |
|-------|-------|
| **Network Name** | `Hardhat Local` |
| **New RPC URL** | `http://127.0.0.1:8545` |
| **Chain ID** | `31337` |
| **Currency Symbol** | `ETH` |

5. Click **Save**.
6. Switch to the **"Hardhat Local"** network.

#### Step 2.2: Import the Test Accounts

We need two accounts to simulate two players.

**Import Account 1 (The Creator):**
1. In MetaMask, click your account icon → **"Import account"**.
2. Paste this Private Key:
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```
3. Click **Import**.
4. You'll see **"Imported Account 1"** with approximately **10,000 ETH**.

**Import Account 2 (The Friend/Opponent):**
1. Click your account icon → **"Import account"** again.
2. Paste this Private Key:
   ```
   0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d
   ```
3. Click **Import**.
4. You'll see **"Imported Account 2"** with approximately **10,000 ETH**.

> [!CAUTION]
> These private keys are **publicly known** Hardhat test keys. They are ONLY for local testing. **NEVER** use them on a real network — anyone could steal your funds.

#### Step 2.3: Note the Addresses

| Role | Address | MetaMask Name |
|------|---------|---------------|
| **Creator** | `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266` | Imported Account 1 |
| **Opponent** | `0x70997970C51812dc3A010C7d01b50e0d17dc79C8` | Imported Account 2 |

---

### PHASE 3: The Demo Flow

#### 🎬 Act 1: Connect Wallet (as the Creator)

1. Make sure MetaMask is set to **Imported Account 2** (this will be the Creator for the demo).
2. Open Chrome and go to `http://localhost:3000`.
3. Click **"CONNECT METAMASK"**.
4. MetaMask will pop up → Click **Connect**.
5. The page now shows:
   - ✅ **"FUNDED WALLET CONNECTED"**
   - Your wallet address displayed.

**🎤 What to say:**
> *"Our app first connects to your crypto wallet. MetaMask acts as your identity on the blockchain — no usernames or passwords needed."*

---

#### 🎬 Act 2: Create a Challenge (as the Creator)

1. Click **"START A BET"** on the home page.
2. Fill in the form:

| Field | Value |
|-------|-------|
| **Opponent Address** | `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266` |
| **Challenge Description** | `I bet I can solve a Rubik's cube in under 2 minutes!` |
| **Bet Amount (ETH)** | `1` |

3. Click **"Send Challenge"**.
4. MetaMask pops up showing:
   - **Amount**: 1 ETH
   - **Network Fee**: ~$0.75
   - **Interacting with**: the contract address
5. Click **Confirm** in MetaMask.
6. Wait 2-3 seconds → The transaction is mined on the blockchain!

**🎤 What to say:**
> *"Player A creates the challenge and deposits 1 ETH into the smart contract. This money is now locked — Player A can't take it back. The blockchain records this transaction permanently."*

---

#### 🎬 Act 3: Switch to the Opponent's Account

1. Open MetaMask → Click on your account at the top.
2. Click the **three dots `⋮`** next to the current account.
3. Go to **"Connected sites"** or **"Permissions"**.
4. Switch the active connection from **Imported Account 2** to **Imported Account 1**.
5. The website will automatically refresh and show the new account address.

**🎤 What to say:**
> *"Now I'm switching to Player B's wallet to simulate the other person. In a real scenario, this would be your friend on their own phone."*

---

#### 🎬 Act 4: Accept the Challenge (as the Opponent)

1. Click **"MY BETS"** on the home page.
2. You'll see the challenge card with status **"Pending"**.
3. Click on the challenge card to open details.
4. Click **"Accept Challenge"**.
5. MetaMask pops up → Confirm sending **1 ETH**.
6. The status changes to **"Ongoing"** / **"Active"**.

**🎤 What to say:**
> *"Player B sees the incoming challenge and accepts it by depositing their own 1 ETH. Now the smart contract holds a total pot of 2 ETH. Neither player can withdraw — only the contract's code can release it."*

---

#### 🎬 Act 5: Submit Proof

1. On the challenge detail page, find the **"Submit Proof"** section.
2. Enter a proof link: `https://youtube.com/watch?v=rubiks-solve-video`
3. Click **"Submit Proof"**.
4. Confirm in MetaMask (this is a gas-only transaction, no ETH transferred).

**🎤 What to say:**
> *"After completing the challenge, the player submits proof — this could be a video link, a photo URL, or any evidence. It's recorded permanently on the blockchain."*

---

#### 🎬 Act 6: Vote on the Winner

Both players need to vote on who won. The smart contract checks if both votes match.

1. **As the current account**, click **"Vote Winner"** and select the winner's address.
2. Confirm in MetaMask.
3. **Switch MetaMask** back to the other account (repeat the account switching from Act 3).
4. Refresh the page → Click **"Vote Winner"** and select the same winner.
5. Confirm in MetaMask.

**🎤 What to say:**
> *"Both players now vote on who won. This is a consensus mechanism — the smart contract requires both parties to agree. No single person can claim the prize alone."*

---

#### 🎬 Act 7: Automatic Payout 🎉

Once both votes match:
1. The smart contract **automatically** transfers the full pot (2 ETH) to the winner.
2. The challenge status changes to **"CHALLENGE SETTLED"**.
3. The page displays: *"The smart contract has verified the consensus and released the total pot of 2 ETH to the winner."*

**🎤 What to say:**
> *"The moment both players agree, the smart contract immediately and automatically pays out 2 ETH to the winner. No delays, no disputes, no middleman. This is the power of decentralized finance."*

---

## 📊 Key Concepts to Mention During the Demo

### What is a Smart Contract?
A smart contract is a **self-executing program** that lives on the blockchain. Once deployed, nobody can change it — not even the developer. It enforces rules automatically, like a vending machine: you put in money + make a selection → you get your item. No cashier needed.

### What is Escrow?
Escrow means a **neutral third party** holds the money until certain conditions are met. In our case, the smart contract IS the escrow. It holds both players' ETH until they vote on the winner.

### What is a Decentralized Application (dApp)?
A dApp is a web application where the backend logic runs on a blockchain instead of a private server. This means:
- **No single point of failure** — the app works even if our server goes down.
- **Transparent** — anyone can verify the contract's code.
- **Trustless** — you don't need to trust anyone; the code enforces the rules.

### What is Gas?
Gas is the **transaction fee** paid to the blockchain network for processing your transaction. On our local network it's free (fake ETH), but on a real network (like Ethereum Mainnet), gas costs real money.

### What is MetaMask?
MetaMask is a **crypto wallet** browser extension. It:
- Stores your private keys securely.
- Signs transactions on your behalf.
- Acts as your identity (your Ethereum address = your username).

---

## 🔧 Troubleshooting During the Demo

| Problem | Solution |
|---------|----------|
| MetaMask shows "Insufficient funds" | Go to Settings → Advanced → **Clear activity tab data** |
| Website shows wrong account | In MetaMask → three dots → Connected sites → switch the active account |
| Transactions are stuck | Restart the Hardhat node (Ctrl+C, then `npx hardhat node` again), redeploy, and clear MetaMask activity |
| Website not loading | Make sure `npm run dev` is running in Terminal 2 |
| "Nonce too high" error | Clear activity tab data in MetaMask Settings → Advanced |

---

## 📁 Project File Structure

```
blkch-demo/
├── contracts/
│   └── BetYourFriend.sol          # The smart contract (Solidity)
├── scripts/
│   └── deploy.js                  # Deployment script
├── src/
│   ├── app/
│   │   ├── page.js                # Home page (wallet connection)
│   │   ├── layout.js              # Root layout (fonts, metadata)
│   │   ├── globals.css            # Global styles
│   │   ├── create/
│   │   │   └── page.js            # Create Challenge page
│   │   └── challenges/
│   │       ├── page.js            # Challenge List page
│   │       └── [id]/
│   │           └── page.js        # Challenge Detail page
│   └── utils/
│       ├── web3.js                # MetaMask connection utilities
│       └── constants.js           # Contract address + ABI
├── hardhat.config.js              # Hardhat configuration
├── package.json                   # Dependencies
└── tailwind.config.js             # Tailwind CSS configuration
```

---

## 🎯 Summary of Commands (Quick Reference)

```bash
# Terminal 1 — Start the blockchain (keep running!)
npx hardhat node

# Terminal 2 — Deploy the contract
npx hardhat run scripts/deploy.js --network localhost

# Terminal 2 — Start the website
npm run dev
```

**MetaMask Setup:**
- Network: `http://127.0.0.1:8545` | Chain ID: `31337`
- Account 1 Key: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- Account 2 Key: `0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d`

**Website:** `http://localhost:3000`

---

> *Built with ❤️ using Solidity, Next.js, Ethers.js, and Hardhat*
