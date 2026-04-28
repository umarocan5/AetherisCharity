# 🕊️ Aetheris Charity
### Decentralized & Transparent Donation Tracking Protocol on Stellar

![Aetheris Preview](aetheris_preview.png)

## 📖 What is this?
Aetheris Charity is a decentralized infrastructure designed to bring radical transparency to the global philanthropic sector. Built on the Stellar network using Soroban smart contracts, it allows donors to register their contributions as immutable on-chain records, ensuring that every donation is verifiable and its impact can be tracked without intermediaries.

## ⚠️ The Problem
The charitable sector often suffers from a lack of transparency, where donors have little to no visibility into how their funds are actually being used. High administrative costs and complex intermediary chains can dilute the impact of donations, leading to a "trust gap" between philanthropic organizations and their supporters.

## 🚀 The Vision
Our vision is to bridge the trust gap through blockchain-backed accountability. By leveraging the immutability of the Stellar ledger, Aetheris Charity empowers donors to become active participants in the impact journey. We aim to create a world where transparency is the default, and every act of giving is a verifiable step toward global change.

## ✨ Key Features
- **Immutable Impact Records**: Every donation is registered directly on the Stellar ledger.
- **Trustworthy Design System**: A clean, high-contrast UI in teal and white, optimized for clarity with zero animations.
- **Peer-to-Peer Verification**: Instant verification of contribution amounts and target projects.
- **Global Accessibility**: Powered by Stellar's low fees and high performance for borderless philanthropic reach.

---

## 🏗 Smart Contract Details
- **Network**: Stellar Testnet
- **Contract ID**: `CDFWFCO4BRZ2Q7553XZ45LCDQLBCPN27UW36FV5YBNKFHMMMMQLUV5X7`
- **Language**: Rust (Soroban SDK)

### Contract Functions
- `register_donation(donor, amount, project_name)`: Create a permanent record of a philanthropic contribution.
- `get_donation(donor)`: Retrieve the immutable details and impact history for a specific donor signature.

---

## 💻 Local Deployment Guide

### Prerequisites
- Node.js v18+
- [Stellar CLI](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup)
- [Freighter Wallet](https://www.freighter.app/)

### Installation & Run
1. **Clone & Install**:
   ```bash
   git clone https://github.com/umarocan5/aetheris-charity.git
   cd aetheris-charity
   npm install
   ```

2. **Run Frontend**:
   ```bash
   npm run dev
   ```

3. **Build Contract (Optional)**:
   ```bash
   cd contracts/aetheris-charity
   stellar contract build
   ```

---

## 📂 Project Structure
- `contracts/aetheris-charity`: Soroban smart contract source code.
- `src/App.jsx`: Main React application logic (Zero Animations).
- `src/styles.css`: Calm teal "Aetheris" design system.
- `dist/`: Production build output.

---
*Empowering global change through 🕊️ transparent finance on Stellar.*
