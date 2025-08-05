# Evernote to OneNote Migration Tool

A comprehensive Node.js tool to migrate notes from Evernote to Microsoft OneNote using ENEX file exports. **No Evernote API credentials required** - just export your notes and migrate!

> ⚠️ **IMPORTANT**: This software is provided "as is" without warranty. **Always backup your data before migration.** See [DISCLAIMER.md](./DISCLAIMER.md) for full terms. By using this tool, you accept full responsibility for any consequences.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Export your Evernote notebooks to ENEX files** (see [Export Guide](#-export-from-evernote))

3. **Choose your migration method:**
   - **Master Migration** (✅ Recommended): `npm run migrate:master`
   - **Personal OneNote** (Individual notebooks): `npm run migrate:personal`
   - **Business OneNote** (Requires SharePoint): `npm run migrate:enex`

## 📋 Available Commands

| Command | Description | Use Case |
|---------|-------------|----------|
| `npm run migrate:master` | **✅ Recommended** - Combine multiple notebooks into organized sections | Most users - clean consolidation |
| `npm run migrate:personal` | Migrate to personal Microsoft account OneNote | Individual notebook preservation |
| `npm run migrate:enex` | **⚠️ Advanced** - Business account (requires SharePoint) | Enterprise |
| `npm run test:enex` | Test ENEX file parsing without migration | **🔧 Debugging** - Validate your ENEX files |
| `npm run revoke:personal` | Clear personal OneNote authentication token | **🔧 Reset auth** if you need to switch accounts |
| `npm run revoke:onenote` | Clear business OneNote authentication token | **🔧 Reset auth** for business accounts |
| `npm start` | Live API migration (requires Evernote API) | **❌ Not recommended** - Complex setup required |

## 🎯 Migration Methods (Recommended: Master Migration)

### Method 1: Master Migration (⭐ Recommended)

**Best for:** Most users who want clean, organized consolidation of their notes.

**Why choose this:**
- ✅ **Best organization** - All notebooks combined into one with clean sections
- ✅ **Unified workspace** - Browse all notes in one place without switching notebooks
- ✅ **Superior navigation** - Use OneNote section tabs to jump between topics
- ✅ **Streamlined search** - Find any content across all notes in one search
- ✅ **Decluttered result** - Replace scattered notebooks with organized master notebook
- ✅ **Uses personal Microsoft account** - No SharePoint license required

**Setup:**
1. Follow the [Personal Account Setup Guide](./CREATE_PERSONAL_APP.md)
2. Export your notebooks from Evernote (see below)
3. Place ENEX files in `./enex-single/` directory
4. Run: `npm run migrate:master`

### Method 2: Personal OneNote Migration (Individual Notebooks)

**Best for:** Users who want to keep their original Evernote notebook structure as separate OneNote notebooks.

**Features:**
- ✅ **Preserves original structure** - Each ENEX file becomes a separate OneNote notebook
- ✅ **Individual notebook migration** - Migrate notebooks one by one
- ✅ **No SharePoint license required**
- ✅ **Works with personal Microsoft accounts**
- ✅ **No Evernote API credentials needed**

**Setup:**
1. Follow the [Personal Account Setup Guide](./CREATE_PERSONAL_APP.md)
2. Export your notebooks from Evernote (see below)
3. Place ENEX files in `./enex-exports/` directory
4. Run: `npm run migrate:personal`

### Method 3: Business OneNote Migration (⚠️ Advanced Users)

**Best for:** Organizations with Microsoft 365 Business licenses.

**Requirements:**
- ❗ **Microsoft 365 Business license with SharePoint**
- ❗ **Work/school Microsoft account**
- ❗ **Azure AD app configuration**
- ❗ **Admin permissions** for app consent

**Why it's more complex:**
- SharePoint licensing often blocks personal accounts
- Requires organizational Azure AD setup
- May hit licensing restrictions

## 📤 Export from Evernote

**You don't need Evernote API credentials!** Just export your notebooks:

1. **Open Evernote desktop application**
2. **Select a notebook** in the sidebar
3. **File → Export Notes...**
4. **Choose format:** "Evernote XML Format (.enex)"
5. **Save location:**
   - For single migration: Save to `./enex-exports/` directory
   - For master migration: Save to `./enex-single/` directory
6. **Repeat for each notebook** you want to migrate

**File organization:**
```
enex-single/           # For master migration (✅ RECOMMENDED - combines all)
├── Personal Notes.enex
├── Work Projects.enex
└── Recipes.enex

enex-exports/           # For individual migrations (separate notebooks)
├── Personal Notes.enex
├── Work Projects.enex
└── Recipes.enex
```

## 🔐 Personal vs Business Microsoft Accounts

### Personal Microsoft Account (✅ Recommended)

**What it is:**
- Accounts like: yourname@outlook.com, yourname@hotmail.com, yourname@live.com
- Free Microsoft accounts you create yourself
- Access to OneNote.com (personal workspace)

**Why it's better:**
- ✅ **No licensing restrictions**
- ✅ **Easy setup** - just need your personal Microsoft account
- ✅ **No SharePoint dependencies**
- ✅ **Works immediately** after Azure AD app creation
- ✅ **Full OneNote features** available

**Perfect for:** Individual users, personal note organization, side projects

### Business Microsoft Account (⚠️ Complex)

**What it is:**
- Work/school accounts like: yourname@company.com
- Managed by your organization's IT department
- Access to organizational SharePoint and OneNote

**Why it's more complex:**
- ❗ **Requires SharePoint license** (often blocks migration)
- ❗ **Organizational restrictions** may apply
- ❗ **IT admin approval** often required
- ❗ **Complex Azure AD setup**
- ❗ **May hit license errors** (error 30121)

**Only use if:** Your organization specifically requires business OneNote integration

## ⚙️ Setup Instructions

### For Master Migration (✅ Recommended)

1. **Create Personal Azure AD App** - Follow [CREATE_PERSONAL_APP.md](./CREATE_PERSONAL_APP.md)
2. **Copy environment file:**
   ```bash
   cp .env.example .env
   ```
3. **Fill in your personal app credentials in `.env`:**
   ```bash
   GRAPH_PERSONAL_TENANT_ID=consumers
   GRAPH_PERSONAL_CLIENT_ID=your_personal_client_id
   GRAPH_PERSONAL_CLIENT_SECRET=your_personal_client_secret
   ```
4. **Export notebooks from Evernote** (see Export Guide above)
5. **Place ENEX files in `./enex-single/` directory**
6. **Run master migration:**
   ```bash
   npm run migrate:master
   ```

### For Individual Migration (Separate Notebooks)

1. **Same setup as Master Migration** (steps 1-4 above)
2. **Place ENEX files in `./enex-exports/` directory**  
3. **Run individual migration:**
   ```bash
   npm run migrate:personal
   ```

### For Business Migration (Advanced)

1. **Follow [AZURE_SETUP.md](./AZURE_SETUP.md)** for business app setup
2. **Ensure SharePoint licensing** is available
3. **Fill in business credentials in `.env`**
4. **Run:** `npm run migrate:enex`

## 📁 Project Structure

```
src/
├── migrateEnexPersonal.ts    # Personal account migration (recommended)
├── migrateEnexMaster.ts      # Master migration (combines notebooks)
├── migrateEnex.ts           # Business account migration
├── enexParser.ts            # ENEX file parser
├── onenotePersonal.ts       # Personal OneNote API client
├── onenoteClient.ts         # Business OneNote API client
└── index.ts                 # Live API migration (legacy)

enex-exports/                # Individual ENEX files
enex-single/                 # ENEX files for master migration
```

## 🐛 Troubleshooting

### Authentication Issues
- **Delete token files** to force re-authentication:
  ```bash
  npm run revoke:personal  # or npm run revoke:onenote
  ```
- **Verify your Azure AD app** permissions and redirect URIs
- **Use personal Microsoft account** for login (not work account)

### Migration Issues
- **Check ENEX files** are valid: `npm run test:enex`
- **Verify file paths** in console output
- **Ensure OneNote permissions** are granted in Azure AD app

### Common Error Solutions
- **"unauthorized_client"** → Wrong tenant ID or app configuration
- **"SharePoint license required"** → Use personal migration instead
- **"Port 3001 in use"** → Change port in Azure AD app redirect URI

## 🔒 Security Notes

- ✅ **`.env` file is git-ignored** - your credentials stay local
- ✅ **Token files are git-ignored** - authentication stays secure
- ✅ **ENEX directories are git-ignored** - your notes stay private
- ⚠️ **Never commit `.env`** or token files to version control

## 📊 Migration Features

- **✅ Complete note content** - text, formatting, lists, links
- **✅ Note metadata** - titles, creation dates, tags
- **✅ Notebook organization** - creates sections per notebook
- **✅ Batch processing** - handles multiple notes efficiently
- **✅ Error handling** - graceful failure recovery
- **✅ Progress tracking** - console output shows status
- **✅ Offline processing** - no internet required for ENEX parsing

## 🚨 Important Notes

- **Evernote API NOT required** - just export to ENEX files
- **Personal Microsoft accounts recommended** - avoid SharePoint complexity
- **Master migration** - great for combining and organizing multiple notebooks
- **Keep your ENEX files** - they're your backup if migration needs adjustment

## 📋 Prerequisites

- Node.js >= 14
- A Microsoft account (personal recommended)
- Exported ENEX files from Evernote

## ⚠️ Disclaimer

**This software is provided "as is" without warranty of any kind.** The authors are not responsible for any data loss, account issues, or other problems that may occur. **Always backup your data before migration.** 

See [DISCLAIMER.md](./DISCLAIMER.md) for complete terms and conditions.

---

**Need help?** Check the troubleshooting section or create an issue with your error details.
