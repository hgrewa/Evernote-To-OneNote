import { EvernoteOAuthClient } from './evernoteAuth';

async function revokeToken() {
  try {
    const oauthClient = new EvernoteOAuthClient();
    await oauthClient.revokeToken();
    console.log('Authentication token revoked successfully.');
    console.log('Run the migration again to re-authenticate.');
  } catch (error) {
    console.error('Error revoking token:', error);
    process.exit(1);
  }
}

revokeToken();
