# ENEX Exports Directory

Place your exported Evernote .enex files in this directory for **individual migrations**.

> ✅ **For most users:** Use `npm run migrate:personal` (recommended)
> 
> ⚠️ **For business users:** Use `npm run migrate:enex` (requires SharePoint license)

## How to Export from Evernote:

1. **Open Evernote desktop application**
2. **Select a notebook** you want to export
3. **Go to File → Export Notes...**
4. **Choose:** "Evernote XML Format (.enex)"
5. **Save the file in this directory**
6. **Repeat for each notebook** you want to migrate

## File Naming:

- Each .enex file typically represents one notebook
- File names will be used as section names in OneNote
- Example files:
  - `Personal Notes.enex`
  - `Work Projects.enex`
  - `Recipes.enex`

## Migration Options:

### Personal OneNote (✅ Recommended)
```bash
npm run migrate:personal
```
- **Uses:** Personal Microsoft account (@outlook.com, @hotmail.com, etc.)
- **Requires:** No SharePoint license
- **Target:** OneNote.com (personal workspace)

### Business OneNote (⚠️ Advanced)
```bash
npm run migrate:enex
```
- **Uses:** Work/school Microsoft account
- **Requires:** SharePoint license
- **Target:** Organizational OneNote

## Alternative: Master Migration

If you want to **combine multiple notebooks** into one organized notebook:

1. **Move your .enex files** to `../enex-single/` directory instead
2. **Run master migration:**
   ```bash
   npm run migrate:master
   ```
3. **Result:** One "Master Notebook" with sections for each original notebook

---

**Need help?** Check the main [README.md](../README.md) for detailed setup instructions.

Or specify a different directory:

```bash
npm run migrate:enex /path/to/your/enex/files
```
