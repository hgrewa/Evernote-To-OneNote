import axios from 'axios';
import * as dotenv from 'dotenv';
import express from 'express';
import open from 'open';
import * as fs from 'fs-extra';
import * as path from 'path';

dotenv.config();

const tenantId = process.env.GRAPH_PERSONAL_TENANT_ID || 'common';
const clientId = process.env.GRAPH_PERSONAL_CLIENT_ID || process.env.GRAPH_CLIENT_ID;
const clientSecret = process.env.GRAPH_PERSONAL_CLIENT_SECRET || process.env.GRAPH_CLIENT_SECRET;
const redirectUri = 'http://localhost:3001/auth/callback';

if (!clientId || !clientSecret) {
  throw new Error('Graph credentials missing. Set GRAPH_PERSONAL_CLIENT_ID, GRAPH_PERSONAL_CLIENT_SECRET (or fallback to GRAPH_CLIENT_ID, GRAPH_CLIENT_SECRET)');
}

interface UserToken {
  access_token: string;
  refresh_token: string;
  expires_at: number;
}

const tokenFilePath = path.join(__dirname, '..', '.onenote-personal-token.json');

async function getStoredUserToken(): Promise<UserToken | null> {
  try {
    if (await fs.pathExists(tokenFilePath)) {
      const tokenData = await fs.readJson(tokenFilePath);
      
      // Check if token is expired (with 5 minute buffer)
      if (Date.now() > (tokenData.expires_at - 300000)) {
        console.log('Stored token has expired, will need to refresh');
        return null;
      }
      
      return tokenData;
    }
  } catch (error) {
    console.error('Error reading stored token:', error);
  }
  return null;
}

async function storeUserToken(tokenData: UserToken): Promise<void> {
  try {
    await fs.writeJson(tokenFilePath, tokenData, { spaces: 2 });
    console.log('Personal OneNote token stored successfully');
  } catch (error) {
    console.error('Error storing token:', error);
    throw error;
  }
}

async function getUserAuthToken(): Promise<string> {
  // Check for existing valid token
  const storedToken = await getStoredUserToken();
  if (storedToken) {
    console.log('Using stored personal OneNote token');
    return storedToken.access_token;
  }

  console.log('No valid personal OneNote token found. Starting personal Microsoft account authentication...');
  return performPersonalAuthFlow();
}

async function performPersonalAuthFlow(): Promise<string> {
  return new Promise((resolve, reject) => {
    const app = express();
    const server = app.listen(3001, () => {
      console.log('Personal OneNote OAuth callback server started on port 3001');
    });

    app.get('/auth/callback', async (req: any, res: any) => {
      const { code, error } = req.query;

      if (error) {
        res.send(`<h1>Authorization Error</h1><p>${error}</p>`);
        server.close();
        reject(new Error(`Authorization failed: ${error}`));
        return;
      }

      if (!code) {
        res.send('<h1>Authorization Failed</h1><p>No authorization code received.</p>');
        server.close();
        reject(new Error('No authorization code received'));
        return;
      }

      try {
        // Exchange code for token using personal Microsoft account endpoint
        const params = new URLSearchParams();
        params.append('client_id', clientId!);
        params.append('client_secret', clientSecret!);
        params.append('code', code);
        params.append('redirect_uri', redirectUri);
        params.append('grant_type', 'authorization_code');

        // Use the tenant-specific endpoint for personal Microsoft accounts
        const tokenResponse = await axios.post(`https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`, params);
        
        const tokenData: UserToken = {
          access_token: tokenResponse.data.access_token,
          refresh_token: tokenResponse.data.refresh_token,
          expires_at: Date.now() + (tokenResponse.data.expires_in * 1000)
        };

        await storeUserToken(tokenData);

        res.send(`
          <h1>Personal OneNote Authentication Successful!</h1>
          <p>You can now close this window and return to the application.</p>
          <p>Your notes will be migrated to your personal OneNote account.</p>
          <script>setTimeout(() => window.close(), 3000);</script>
        `);
        server.close();
        resolve(tokenData.access_token);

      } catch (tokenError: any) {
        console.error('Token exchange failed:', tokenError.response?.data || tokenError.message);
        res.send(`<h1>Token Exchange Failed</h1><p>${tokenError.message}</p>`);
        server.close();
        reject(tokenError);
      }
    });

    // Create authorization URL for personal Microsoft accounts
    const authUrl = `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/authorize?` + 
      `client_id=${clientId}&` +
      `response_type=code&` +
      `redirect_uri=${encodeURIComponent(redirectUri)}&` +
      `scope=${encodeURIComponent('https://graph.microsoft.com/Notes.ReadWrite offline_access')}&` +
      `response_mode=query`;

    console.log('Opening browser for Personal OneNote authorization...');
    console.log('Please log in with your PERSONAL Microsoft account (not work/school account)');
    console.log('If the browser doesn\'t open automatically, please visit:', authUrl);
    
    open(authUrl).catch(() => {
      console.log('Could not open browser automatically. Please visit the URL above manually.');
    });
  });
}

export async function getPersonalOneNoteToken(): Promise<string> {
  return getUserAuthToken();
}

export async function createNotebookPersonal(displayName: string): Promise<any> {
  const token = await getPersonalOneNoteToken();
  
  try {
    const res = await axios.post('https://graph.microsoft.com/v1.0/me/onenote/notebooks', {
      displayName,
    }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error: any) {
    console.error('Failed to create notebook in personal OneNote:', error.response?.data || error.message);
    throw new Error(`Failed to create notebook: ${error.response?.data?.error?.message || error.message}`);
  }
}

export async function createSectionPersonal(notebookId: string, name: string): Promise<any> {
  const token = await getPersonalOneNoteToken();
  
  try {
    const res = await axios.post(`https://graph.microsoft.com/v1.0/me/onenote/notebooks/${notebookId}/sections`, {
      displayName: name,
    }, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return res.data;
  } catch (error: any) {
    console.error('Failed to create section in personal OneNote:', error.response?.data || error.message);
    throw new Error(`Failed to create section: ${error.response?.data?.error?.message || error.message}`);
  }
}

export async function createPagePersonal(sectionId: string, title: string, content: string): Promise<void> {
  const token = await getPersonalOneNoteToken();
  
  const html = `
  <!DOCTYPE html>
  <html>
    <head>
      <title>${title}</title>
    </head>
    <body>
      ${content}
    </body>
  </html>`;
  
  try {
    await axios.post(`https://graph.microsoft.com/v1.0/me/onenote/sections/${sectionId}/pages`, html, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/xhtml+xml'
      }
    });
  } catch (error: any) {
    console.error('Failed to create page in personal OneNote:', error.response?.data || error.message);
    throw new Error(`Failed to create page: ${error.response?.data?.error?.message || error.message}`);
  }
}
