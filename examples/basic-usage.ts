import { RentaswapClient } from '../sdk/typescript/src';
import { PublicKey } from '@solana/web3.js';

async function main() {
  // Initialize the client
  const client = new RentaswapClient('https://api.mainnet-beta.solana.com');

  // Fetch the latest listings for a specific service
  console.log('Fetching listings for Cursor Pro...');
  const listings = await client.getListings('Cursor Pro');
  
  if (listings.length > 0) {
    console.log(`Found ${listings.length} listings. Best price: ${listings[0].ask_price_usdc} USDC`);
    
    // Example: Build a buy transaction for the first listing
    const buyerWallet = new PublicKey('11111111111111111111111111111111'); // Replace with real wallet
    try {
      const tx = await client.buildBuyTransaction(listings[0].id, buyerWallet);
      console.log('Transaction built successfully. Ready to sign and send.');
    } catch (e) {
      console.error('Failed to build transaction', e);
    }
  } else {
    console.log('No listings found.');
  }
}

main();
