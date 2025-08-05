# Create Personal Microsoft Account Azure AD App (⭐ Recommended)

> ✅ **This is the recommended approach for most users!**
> 
> Personal Microsoft accounts are much easier to set up and don't require SharePoint licensing.

## Why Choose Personal Migration?

**Benefits:**
- ✅ **No SharePoint license required**
- ✅ **Works with any personal Microsoft account**
- ✅ **Simple setup process** (5 minutes)
- ✅ **More reliable authentication**
- ✅ **No organizational restrictions**
- ✅ **Migrates to OneNote.com** (personal workspace)

**Perfect for:** Individual users, personal notes, side projects, avoiding business complexity

## Step-by-Step Instructions

### 1. Create New App Registration
1. Go to [Azure Portal](https://portal.azure.com/) → Azure Active Directory → App registrations
2. Click **"New registration"**
3. Fill in the form:
   - **Name**: `Evernote OneNote Migration - Personal`
   - **Supported account types**: Select **"Personal Microsoft accounts only"**
   - **Redirect URI**: 
     - Platform: **Web**
     - URI: `http://localhost:3001/auth/callback`
4. Click **"Register"**

### 2. Get Application Details
After registration, copy these values:
- **Application (client) ID** - copy this value
- **Directory (tenant) ID** - will show as "common" but you'll use "consumers"

### 3. Create Client Secret
1. Go to **"Certificates & secrets"** (left sidebar)
2. Click **"New client secret"**
3. Add description: `Personal OneNote Migration`
4. Set expiration: `24 months`
5. Click **"Add"**
6. **🚨 IMMEDIATELY COPY THE VALUE** (not the ID) - you won't see it again!

### 4. Configure API Permissions
1. Go to **"API permissions"** (left sidebar)
2. Click **"Add a permission"**
3. Select **"Microsoft Graph"**
4. Select **"Delegated permissions"**
5. Add these permissions:
   - `Notes.ReadWrite` - Create and modify OneNote pages
   - `User.Read` - Basic user profile (usually already added)
6. Click **"Add permissions"**
7. **No admin consent needed** for personal accounts

### 5. Update Environment Variables

Copy the example environment file:
```bash
cp .env.example .env
```

Edit `.env` and add your values:
```bash
# Personal Microsoft Account Azure AD App (for migrate:personal)
GRAPH_PERSONAL_TENANT_ID=consumers
GRAPH_PERSONAL_CLIENT_ID=your_new_client_id_here
GRAPH_PERSONAL_CLIENT_SECRET=your_new_client_secret_here
```

**Important:** 
- ✅ Use `consumers` as the tenant ID (not "common")
- ✅ This tells Azure to only accept personal Microsoft accounts

### 6. Export Your Evernote Notebooks

1. **Open Evernote desktop application**
2. **Select a notebook** in the sidebar  
3. **File → Export Notes...**
4. **Choose:** "Evernote XML Format (.enex)"
5. **Save to:** `./enex-exports/` directory (create if doesn't exist)
6. **Repeat** for each notebook you want to migrate

### 7. Run Migration

```bash
# Install dependencies (first time only)
npm install

# Run personal migration
npm run migrate:personal
```

The tool will:
1. Open your browser for Microsoft authentication
2. Ask you to sign in with your **personal Microsoft account**
3. Request permission to access OneNote
4. Process your ENEX files and create OneNote pages

### 8. Alternative: Master Migration

If you want to combine multiple notebooks into one organized notebook:

1. **Place ENEX files** in `./enex-single/` directory
2. **Run master migration:**
   ```bash
   npm run migrate:master
   ```
3. **Result:** One "Master Notebook" with sections for each original notebook

## What Microsoft Account to Use?

### ✅ Personal Microsoft Accounts (Use These)
- yourname@outlook.com
- yourname@hotmail.com  
- yourname@live.com
- yourname@msn.com
- Any account you created yourself at account.microsoft.com

### ❌ Work/School Accounts (Don't Use These)
- yourname@company.com
- yourname@university.edu
- Any account managed by an organization

## Troubleshooting

### Authentication Issues

**"unauthorized_client" error:**
- Check that you selected **"Personal Microsoft accounts only"** during app registration
- Verify `GRAPH_PERSONAL_TENANT_ID=consumers` in your `.env` file
- Make sure you're signing in with a personal Microsoft account

**Permission errors:**
- Verify `Notes.ReadWrite` permission is added to your app
- Try deleting the token file: `npm run revoke:personal`

### Migration Issues

**"No ENEX files found":**
- Check that your .enex files are in `./enex-exports/` directory
- Verify file extensions are `.enex` (not `.enex.txt`)

**Network errors:**
- Check your internet connection
- Try running `npm run revoke:personal` and re-authenticating

### Testing Your Setup

Test if your ENEX files are valid:
```bash
npm run test:enex
```

This will parse your files without migrating to verify they're readable.

## Security Notes

- ✅ Your `.env` file is automatically git-ignored
- ✅ Authentication tokens are stored locally and git-ignored
- ✅ Your ENEX files are git-ignored to protect your notes
- ⚠️ Never share your client secret or commit it to version control

## What Happens During Migration?

1. **Authentication:** Browser opens for Microsoft login
2. **Authorization:** You grant OneNote access permissions  
3. **Processing:** Tool reads your ENEX files locally
4. **Migration:** Creates OneNote notebook with sections for each Evernote notebook
5. **Result:** All your notes are now in OneNote.com

**Migration preserves:**
- ✅ Note titles and content
- ✅ Creation and modification dates
- ✅ Text formatting (bold, italic, lists)
- ✅ Note organization (notebooks → sections)

---

**Ready to migrate?** Follow the steps above and run `npm run migrate:personal`!
- **NOT** your work/school account
- The app must be configured for "Personal Microsoft accounts only"
