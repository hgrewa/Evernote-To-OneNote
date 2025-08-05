import Evernote from 'evernote';
import * as dotenv from 'dotenv';
import { EvernoteOAuthClient } from './evernoteAuth';

dotenv.config();

let evernoteClientInstance: Evernote.Client | null = null;

export async function getEvernoteClient(): Promise<Evernote.Client> {
  if (evernoteClientInstance) {
    return evernoteClientInstance;
  }

  const oauthClient = new EvernoteOAuthClient();
  const tokenData = await oauthClient.authenticate();

  evernoteClientInstance = new Evernote.Client({
    token: tokenData.accessToken,
    sandbox: process.env.EVERNOTE_SANDBOX === 'true',
    serviceHost: tokenData.edamNoteStoreUrl ? 
      new URL(tokenData.edamNoteStoreUrl).hostname : 
      (process.env.EVERNOTE_SANDBOX === 'true' ? 'sandbox.evernote.com' : 'www.evernote.com')
  });

  return evernoteClientInstance;
}

// Legacy export for backwards compatibility
export const evernoteClient = {
  async getUserStore() {
    const client = await getEvernoteClient();
    return client.getUserStore();
  },
  async getNoteStore() {
    const client = await getEvernoteClient();
    return client.getNoteStore();
  }
};
