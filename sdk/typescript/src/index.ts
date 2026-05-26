import axios from 'axios';
import { Connection, PublicKey, Transaction } from '@solana/web3.js';

export interface Listing {
  id: string;
  service: string;
  ask_price_usdc: number;
  days_left: number;
  seller: string;
}

export class RentaswapClient {
  private apiUrl: string;
  private connection: Connection;

  constructor(rpcUrl: string, apiUrl: string = 'https://api.rentaswap.com') {
    this.apiUrl = apiUrl;
    this.connection = new Connection(rpcUrl);
  }

  /**
   * Fetch active subscription listings from the order book.
   */
  async getListings(service?: string): Promise<Listing[]> {
    const params = service ? { service } : {};
    const response = await axios.get(`${this.apiUrl}/api/listings`, { params });
    return response.data;
  }

  /**
   * Fetch global protocol stats (GMV, burns, etc.)
   */
  async getStats(): Promise<any> {
    const response = await axios.get(`${this.apiUrl}/api/stats`);
    return response.data;
  }

  /**
   * Prepares an atomic swap transaction for a buyer.
   * Note: You must sign and send this transaction using a Solana wallet.
   */
  async buildBuyTransaction(listingId: string, buyerPubkey: PublicKey): Promise<Transaction> {
    const response = await axios.post(`${this.apiUrl}/api/buy`, {
      listing_id: listingId,
      buyer: buyerPubkey.toBase58()
    });
    
    // Deserialize the base64 transaction returned by the API
    const txBuffer = Buffer.from(response.data.transaction, 'base64');
    return Transaction.from(txBuffer);
  }
}
