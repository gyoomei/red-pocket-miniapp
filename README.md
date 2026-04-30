# Red Pocket Mini App 🧧

Farcaster Mini App for sharing crypto red pockets (lucky money) with FCFS distribution.

## Features

- 🎁 **Create Red Pockets** - Share USDC with multiple recipients
- ⚖️ **Equal Split** - Everyone gets the same amount
- 🎲 **Random Split** - Random amounts for more excitement
- 🏃 **FCFS** - First come, first served distribution
- 💬 **Custom Messages** - Add personal messages to your red pockets
- 🎨 **Beautiful UI** - Eye-candy design with smooth animations

## Tech Stack

- **Next.js 16** - React framework with App Router
- **Tailwind CSS 4** - Styling
- **Farcaster Mini App SDK** - Farcaster integration
- **Viem + Wagmi** - Ethereum interactions
- **Base** - L2 blockchain

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

## Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_CHAIN_ID=8453
NEXT_PUBLIC_RPC_URL=https://mainnet.base.org
```

## Deployment

Deploy to Vercel:

```bash
vercel --prod
```

## License

MIT
