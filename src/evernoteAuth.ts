import { OAuth } from 'oauth';
import express, { Request, Response } from 'express';
import open from 'open';
import * as fs from 'fs-extra';
import * as path from 'path';
import * as dotenv from 'dotenv';

dotenv.config();

interface EvernoteTokenData {
  accessToken: string;
  accessTokenSecret: string;
  edamShard: string;
  edamUserId: string;
  edamExpires: string;
  edamNoteStoreUrl: string;
  edamWebApiUrlPrefix: string;
}

export class EvernoteOAuthClient {
  private oauth: OAuth;
  private apiKey: string;
  private apiSecret: string;
  private sandbox: boolean;
  private callbackUrl: string;
  private tokenFilePath: string;

  constructor() {
    this.apiKey = process.env.EVERNOTE_API_KEY!;
    this.apiSecret = process.env.EVERNOTE_API_SECRET!;
    this.sandbox = process.env.EVERNOTE_SANDBOX === 'true';
    this.callbackUrl = process.env.EVERNOTE_CALLBACK_URL || 'http://localhost:3001/auth/callback';
    this.tokenFilePath = path.join(__dirname, '..', '.evernote-token.json');

    if (!this.apiKey || !this.apiSecret) {
      throw new Error('Evernote API credentials missing. Set EVERNOTE_API_KEY and EVERNOTE_API_SECRET in .env');
    }

    const baseUrl = this.sandbox ? 'https://sandbox.evernote.com' : 'https://www.evernote.com';
    
    this.oauth = new OAuth(
      `${baseUrl}/oauth`,
      `${baseUrl}/oauth`,
      this.apiKey,
      this.apiSecret,
      '1.0',
      this.callbackUrl,
      'HMAC-SHA1'
    );
  }

  async getStoredToken(): Promise<EvernoteTokenData | null> {
    try {
      if (await fs.pathExists(this.tokenFilePath)) {
        const tokenData = await fs.readJson(this.tokenFilePath);
        
        // Check if token is expired
        const expiresTime = parseInt(tokenData.edamExpires);
        if (Date.now() > expiresTime) {
          console.log('Stored token has expired');
          await fs.remove(this.tokenFilePath);
          return null;
        }
        
        return tokenData;
      }
    } catch (error) {
      console.error('Error reading stored token:', error);
    }
    return null;
  }

  private async storeToken(tokenData: EvernoteTokenData): Promise<void> {
    try {
      await fs.writeJson(this.tokenFilePath, tokenData, { spaces: 2 });
      console.log('Token stored successfully');
    } catch (error) {
      console.error('Error storing token:', error);
      throw error;
    }
  }

  async authenticate(): Promise<EvernoteTokenData> {
    // Check for existing valid token
    const storedToken = await this.getStoredToken();
    if (storedToken) {
      console.log('Using stored authentication token');
      return storedToken;
    }

    console.log('No valid token found. Starting OAuth flow...');
    return this.performOAuthFlow();
  }

  private async performOAuthFlow(): Promise<EvernoteTokenData> {
    return new Promise((resolve, reject) => {
      // Step 1: Get request token
      this.oauth.getOAuthRequestToken((error: any, oauthToken: string, oauthTokenSecret: string, results: any) => {
        if (error) {
          reject(new Error(`Error getting OAuth request token: ${error.message}`));
          return;
        }

        console.log('Received temporary token:', oauthToken);

        // Step 2: Set up callback server and redirect user
        const app = express();
        const server = app.listen(3001, () => {
          console.log('OAuth callback server started on port 3001');
        });

        app.get('/auth/callback', (req: any, res: any) => {
          const { oauth_token, oauth_verifier, sandbox_lnb } = req.query;

          if (!oauth_verifier) {
            res.send('<h1>Authorization Rejected</h1><p>You did not authorize the application.</p>');
            server.close();
            reject(new Error('User did not authorize the application'));
            return;
          }

          // Step 3: Exchange for access token
          this.oauth.getOAuthAccessToken(
            oauth_token as string,
            oauthTokenSecret,
            oauth_verifier as string,
            (error: any, accessToken: string, accessTokenSecret: string, results: any) => {
              if (error) {
                res.send(`<h1>Authentication Error</h1><p>${error.message}</p>`);
                server.close();
                reject(new Error(`Error getting access token: ${error.message}`));
                return;
              }

              const tokenData: EvernoteTokenData = {
                accessToken,
                accessTokenSecret,
                edamShard: results.edam_shard,
                edamUserId: results.edam_userId,
                edamExpires: results.edam_expires,
                edamNoteStoreUrl: results.edam_noteStoreUrl,
                edamWebApiUrlPrefix: results.edam_webApiUrlPrefix
              };

              this.storeToken(tokenData)
                .then(() => {
                  res.send(`
                    <h1>Authentication Successful!</h1>
                    <p>You can now close this window and return to the application.</p>
                    <script>setTimeout(() => window.close(), 3000);</script>
                  `);
                  server.close();
                  resolve(tokenData);
                })
                .catch((storeError) => {
                  res.send(`<h1>Error</h1><p>Failed to store token: ${storeError.message}</p>`);
                  server.close();
                  reject(storeError);
                });
            }
          );
        });

        // Redirect user to authorization URL
        const baseUrl = this.sandbox ? 'https://sandbox.evernote.com' : 'https://www.evernote.com';
        const authUrl = `${baseUrl}/OAuth.action?oauth_token=${oauthToken}`;
        
        console.log('Opening browser for authorization...');
        console.log('If the browser doesn\'t open automatically, please visit:', authUrl);
        
        open(authUrl).catch(() => {
          console.log('Could not open browser automatically. Please visit the URL above manually.');
        });
      });
    });
  }

  async revokeToken(): Promise<void> {
    try {
      if (await fs.pathExists(this.tokenFilePath)) {
        await fs.remove(this.tokenFilePath);
        console.log('Token revoked and removed from storage');
      }
    } catch (error) {
      console.error('Error revoking token:', error);
      throw error;
    }
  }
}
