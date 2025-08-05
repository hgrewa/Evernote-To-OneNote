# Azure AD App Configuration for Business OneNote Migration

> ⚠️ **Warning: This is for advanced users only!** 
> 
> **For most users, we recommend using [Personal OneNote Migration](./CREATE_PERSONAL_APP.md) instead.**
> 
> Business migration requires SharePoint licensing and often fails with license errors.

## Why Business Migration is Complex

**Common Issues:**
- ❌ **SharePoint License Required** (Error 30121)
- ❌ **Organizational restrictions** may block personal accounts
- ❌ **Admin approval required** for app permissions
- ❌ **Complex tenant configurations**

**Alternative:** Use `npm run migrate:personal` with a personal Microsoft account instead.

## If You Still Need Business Migration

### Prerequisites
- Microsoft 365 Business license with SharePoint
- Work/school Microsoft account
- Azure AD admin permissions
- Organizational approval for app registration

### 1. App Registration Settings

**Supported account types:** 
- ✅ "Accounts in this organizational directory only"
- ❌ NOT "Personal Microsoft accounts"

### 2. Redirect URIs
Add this redirect URI to your Azure AD app:
```
http://localhost:3001/auth/callback
```

**How to add:**
1. Go to Azure portal → Azure Active Directory → App registrations
2. Select your app (or create new one)
3. Go to "Authentication" in the left menu
4. Under "Platform configurations" click "+ Add a platform"
5. Choose "Web"
6. Add redirect URI: `http://localhost:3001/auth/callback`
7. Click "Configure"

### 3. API Permissions
Your app needs these Microsoft Graph permissions:

**Required permissions:**
- `Notes.ReadWrite` (Delegated) - Read and write user notes
- `User.Read` (Delegated) - Basic user profile
- `offline_access` (Delegated) - Maintain access to data

**How to add:**
1. In your app → "API permissions" → "+ Add a permission"
2. Choose "Microsoft Graph" → "Delegated permissions"
3. Search for and select:
   - `Notes.ReadWrite`
   - `User.Read` 
   - `offline_access`
4. Click "Add permissions"
5. Click "Grant admin consent" (requires admin)

### 4. Client Secret
Create a client secret:
1. Go to "Certificates & secrets" → "Client secrets"
2. Click "+ New client secret"
3. Add description: `OneNote Migration`
4. Set expiration: `24 months`
5. Click "Add"
6. **IMMEDIATELY COPY THE VALUE** - you won't see it again

### 5. Environment Configuration

Add these to your `.env` file:
```bash
# Business/Organizational Azure AD App
GRAPH_TENANT_ID=your_tenant_id_here
GRAPH_CLIENT_ID=your_client_id_here  
GRAPH_CLIENT_SECRET=your_client_secret_here
```

### 6. Test Migration

```bash
npm run migrate:enex
```

## Troubleshooting Business Migration

### Error 30121 (SharePoint License Required)
**Solution:** Use personal migration instead
```bash
npm run migrate:personal
```

### Authentication Failures
- Verify your tenant ID is correct (not "common" or "consumers")
- Ensure app is registered in correct directory
- Check that admin consent was granted

### Permission Errors
- Verify all required permissions are added
- Ensure admin consent was granted
- Check user has access to OneNote in your organization

## Recommended Alternative

**Instead of business migration, use personal migration:**

1. **Create personal Azure AD app** - [Follow this guide](./CREATE_PERSONAL_APP.md)
2. **Use your personal Microsoft account** (@outlook.com, @hotmail.com, etc.)
3. **Run:** `npm run migrate:personal`
4. **Result:** Notes migrate to your personal OneNote.com account

**Benefits:**
- ✅ No SharePoint license required
- ✅ No organizational restrictions  
- ✅ Simpler setup process
- ✅ More reliable authentication
- ✅ Full OneNote features available

---

**Still having issues?** Consider using personal migration - it's much more reliable and easier to set up!

```bash
npm run migrate:enex
```

The app will:
1. Open your browser for OneNote authorization
2. You'll log in with your Microsoft account
3. Grant permission to access your OneNote notebooks
4. Migration will proceed automatically

## Troubleshooting

If you get permission errors:
1. Double-check the redirect URI is exactly: `http://localhost:3001/callback`
2. Ensure API permissions are added and admin consent is granted
3. Make sure you're logging in with an account that has OneNote access
