# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2025-08-05

### 🎉 Initial Release

**First public release of the Evernote to OneNote Migration Tool!**

### ✨ Added
- **Master Migration Feature** (`npm run migrate:master`) - ⭐ **RECOMMENDED** - Combine multiple ENEX files into one organized OneNote notebook with sections
- **Personal OneNote Migration** (`npm run migrate:personal`) - Individual migration preserving original notebook structure
- **Business OneNote Migration** (`npm run migrate:enex`) - Advanced migration for organizational accounts
- **ENEX File Parser** - Process exported Evernote XML files without API credentials
- **Multiple Authentication Methods** - Support for both personal and business Microsoft accounts
- **Comprehensive Documentation** - Setup guides, troubleshooting, and examples
- **Sample Files** - Test the migration with provided sample ENEX files

### 📊 Migration Methods
1. **Master Migration (✅ RECOMMENDED)** - Multiple ENEX files → Single organized notebook with sections
2. **Individual Migration** - Individual ENEX files → Separate OneNote notebooks
3. **Business Migration** - Enterprise migration (requires SharePoint licensing)

### 🔧 Commands
- `npm run migrate:master` - ⭐ **RECOMMENDED** - Master consolidation migration  
- `npm run migrate:personal` - Individual Microsoft account migration
- `npm run migrate:enex` - Business account migration
- `npm run test:enex` - Test ENEX file parsing
- `npm run revoke:personal` - Clear personal authentication tokens
- `npm run revoke:onenote` - Clear business authentication tokens

### 📚 Documentation
- **README.md** - Comprehensive migration guide
- **QUICKSTART.md** - 5-minute setup guide
- **CREATE_PERSONAL_APP.md** - Personal Azure AD app setup (recommended)
- **AZURE_SETUP.md** - Business Azure AD app setup (advanced)
- **DOCUMENTATION.md** - Complete documentation overview

### 🔐 Security Features
- Environment variables properly git-ignored
- Sanitized .env.example template
- Authentication tokens excluded from version control
- ENEX files and migration summaries git-ignored

### 📁 Project Structure
```
├── src/                        # TypeScript source code
├── enex-exports/              # Individual migration input directory
├── enex-single/               # Master migration input directory
├── .env.example               # Sanitized environment template
└── Documentation files
```

### 🎯 Highlights
- **Master migration recommended** - ⭐ **Best approach** - Combines notebooks into organized sections for superior organization
- **No Evernote API credentials required** - Just export to ENEX files
- **Personal Microsoft accounts** - Avoids SharePoint complexity
- **Production-ready documentation** - Comprehensive guides for all skill levels
- **Security-first approach** - No credentials exposed in git history
- **⚠️ Comprehensive disclaimer** - Clear legal protection and user warnings

---

**⚠️ Important:** Read [DISCLAIMER.md](./DISCLAIMER.md) before use. Always backup your data.

**Getting Started:** See [QUICKSTART.md](./QUICKSTART.md) for 5-minute setup or [README.md](./README.md) for comprehensive documentation.
