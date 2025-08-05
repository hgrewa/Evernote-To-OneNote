# Sample ENEX Files for Testing

These are sample ENEX files to test the **master migration feature** without using your real data.

> 🧪 **Perfect for testing:** Try the master migration with these sample files before using your real Evernote exports.

## Sample Files Included
- `Work Notes.enex` - Sample work-related notes (3 notes)
- `Personal Journal.enex` - Sample personal journal entries (3 notes)  
- `Recipe Collection.enex` - Sample recipe notes (3 notes)

## Test the Master Migration

**1. Verify files are present:**
```bash
ls -la enex-single/*.enex
```

**2. Run master migration:**
```bash
npm run migrate:master
```

**3. Expected result:**
- ✅ **OneNote notebook created**: "Evernote Master Migration [timestamp]"
- ✅ **3 sections created**: Work Notes, Personal Journal, Recipe Collection
- ✅ **9 total notes migrated**: 3 notes per section
- ✅ **Summary file created**: `enex-exports/master-migration-summary.json`

## What This Tests

- ✅ **ENEX file parsing** - Verifies the parser works correctly
- ✅ **Personal authentication** - Tests your Azure AD app setup
- ✅ **OneNote API integration** - Confirms notebook/section/page creation
- ✅ **Master migration logic** - Validates the combining feature
- ✅ **Content preservation** - Ensures formatting and metadata are maintained

## After Testing

Once you've verified the master migration works with sample files:

1. **Clear the test results** (optional):
   ```bash
   npm run revoke:personal  # Clear auth to start fresh
   ```

2. **Replace sample files** with your real ENEX exports from Evernote

3. **Run your real migration**:
   ```bash
   npm run migrate:master
   ```

## Troubleshooting with Sample Files

If sample migration fails:
- ✅ **Check authentication setup** in [CREATE_PERSONAL_APP.md](../CREATE_PERSONAL_APP.md)
- ✅ **Verify environment variables** in `.env` file
- ✅ **Test individual parsing**:
   ```bash
   npm run test:enex
   ```

**Sample files working but real files failing?**
- Your real ENEX files may have formatting issues
- Try exporting individual notebooks instead of large ones
- Check console output for specific error messages

---

**Ready to test?** Run `npm run migrate:master` with these sample files!
