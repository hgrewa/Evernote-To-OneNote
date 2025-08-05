# 🚀 Quick Start Guide

Get running with Evernote to OneNote migration in 5 minutes!

> ⚠️ **Important**: Always backup your data before migration. This tool is provided "as is" without warranty. See [DISCLAIMER.md](./DISCLAIMER.md) for full terms.

## 1. Install Dependencies 

```bash
git clone <this-repo>
cd evernote-to-onenote
npm install
```

## 2. Choose Your Migration Path

### 📋 Option A: Master Migration (Recommended)

**Perfect for:** Most users - creates a single organized OneNote with clear structure

```bash
# 1. Set up environment
cp .env.example .env

# 2. Create Azure AD app (5 minutes)
# Follow: [CREATE_PERSONAL_APP.md](./CREATE_PERSONAL_APP.md)

# 3. Export from Evernote to ./enex-single/
# File → Export Notes → Evernote XML Format (.enex)

# 4. Combine and migrate!
npm run migrate:master
```

**Result:** All notebooks combined into one OneNote with separate sections for each original notebook

📖 **Detailed Guide:** [Master Migration Setup](./README.md#method-1-master-migration-recommended)

### 📝 Option B: Individual Migration (Separate Notebooks)

**Perfect for:** Users who want to keep original notebook structure as separate OneNote notebooks

```bash
# 1. Set up environment (same as Option A)
cp .env.example .env

# 2. Create Azure AD app (same as Option A)
# Follow: [CREATE_PERSONAL_APP.md](./CREATE_PERSONAL_APP.md)

# 3. Export from Evernote to ./enex-exports/
# Export each notebook separately as .enex files

# 4. Migrate individually!
npm run migrate:personal
```

**Result:** Each ENEX file becomes a separate OneNote notebook (maintains original structure)

📖 **Detailed Guide:** [Individual Migration Setup](./README.md#method-2-individual-migration)

### ⚠️ Option C: Business OneNote (Advanced Only)

**Requirements:** SharePoint license, organizational approval

```bash
# Follow: AZURE_SETUP.md (complex setup)
npm run migrate:enex
```

📖 **Detailed Guide:** [Business OneNote Setup](./README.md#method-3-business-onenote) | [Azure Setup Guide](./AZURE_SETUP.md)

## 3. Test with Samples (Optional)

```bash
# Test master migration with provided sample files
npm run migrate:master

# Test ENEX parsing without migration
npm run test:enex
```

## 4. Troubleshooting

**Authentication issues:**
```bash
npm run revoke:personal  # Clear tokens and try again
```

**Need help:**
- Check the main [README.md](./README.md) for detailed instructions
- Review setup guides: [CREATE_PERSONAL_APP.md](./CREATE_PERSONAL_APP.md)

---

**That's it!** Your Evernote notes are now in OneNote. 🎉
