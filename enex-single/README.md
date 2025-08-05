# ENEX Single Files Directory

Drop your individual ENEX files here for **master migration** - combining multiple notebooks into one organized OneNote notebook.

> 🔥 **New Feature:** Master migration combines multiple Evernote notebooks into a single, organized OneNote notebook with sections for each original notebook.

## Purpose
This directory contains the **input** ENEX files that will be combined into a single master OneNote notebook.

## How to Use Master Migration

### 1. Export from Evernote
1. **Open Evernote desktop application**
2. **For each notebook** you want to include:
   - Select the notebook
   - File → Export Notes...
   - Choose "Evernote XML Format (.enex)"
   - Save to this `enex-single/` directory

### 2. Run Master Migration
```bash
npm run migrate:master
```

### 3. Result
- **One OneNote notebook** with all your content
- **Organized sections** - one per original Evernote notebook
- **All notes migrated** with original formatting and metadata

## 📊 Detailed Structure Mapping

**Input:** Multiple ENEX files → **Output:** Single organized OneNote notebook

```
📁 enex-single/ (Input Directory)           📓 OneNote Result
├── Personal Notes.enex                  →  📓 "Evernote Master Migration [Date]"
│   ├── Weekend Plans (note)             →     ├── 📁 Personal Notes (section)
│   ├── Shopping List (note)             →     │   ├── 📄 Weekend Plans (page)
│   └── Meeting Notes (note)             →     │   ├── 📄 Shopping List (page)
│                                        →     │   └── 📄 Meeting Notes (page)
├── Work Projects.enex                   →     │
│   ├── Project Alpha (note)             →     ├── 📁 Work Projects (section)
│   ├── Team Meeting (note)              →     │   ├── 📄 Project Alpha (page)
│   └── Budget Review (note)             →     │   ├── 📄 Team Meeting (page)
│                                        →     │   └── 📄 Budget Review (page)
└── Travel Journal.enex                  →     │
    ├── Paris Trip (note)                →     └── 📁 Travel Journal (section)
    └── Hotel Bookings (note)            →         ├── 📄 Paris Trip (page)
                                         →         └── 📄 Hotel Bookings (page)
```

**🎯 Key Benefits of This Structure:**
- **One notebook to rule them all** - No more switching between multiple notebooks
- **Clean section organization** - Each original notebook becomes a logical section
- **Preserved relationships** - Notes that belonged together stay together
- **Easy browsing** - Use OneNote's section tabs to navigate between topics
- **Unified search** - Find any note across all your content in one search

## Example Structure
```
enex-single/
├── Personal Notes.enex      → Will become "Personal Notes" section
├── Work Projects.enex       → Will become "Work Projects" section  
├── Travel Journal.enex      → Will become "Travel Journal" section
└── Recipe Collection.enex   → Will become "Recipe Collection" section
```

## What You Get

After running `npm run migrate:master`:

**OneNote Result:**
- **Notebook Name**: "Evernote Master Migration [Date]"
- **Sections**: One section per ENEX file
- **Pages**: All notes from each original notebook

**Summary File:**
- **Location**: `../enex-exports/master-migration-summary.json`
- **Contains**: Migration statistics, file mapping, timestamps

## Benefits of Master Migration

- ✅ **Consolidation**: All notebooks in one place
- ✅ **Organization**: Clean section structure  
- ✅ **Easy navigation**: Browse all notes in one notebook
- ✅ **Preserved structure**: Original notebook organization maintained
- ✅ **Personal account**: Uses reliable personal Microsoft account

## Authentication

Master migration uses **personal Microsoft account authentication** (same as `migrate:personal`):
- ✅ No SharePoint license required
- ✅ Works with @outlook.com, @hotmail.com, @live.com accounts
- ✅ Migrates to OneNote.com personal workspace

## Comparison: Individual vs Master Migration

| Feature | Individual (`migrate:personal`) | Master (`migrate:master`) |
|---------|--------------------------------|---------------------------|
| **Result** | Multiple separate OneNote notebooks | **One organized notebook with sections** |
| **Structure** | Personal Notes.enex → "Personal Notes" notebook<br>Work.enex → "Work" notebook | Personal Notes.enex → "Personal Notes" section<br>Work.enex → "Work" section |
| **Navigation** | Switch between multiple notebooks | **Browse sections within one notebook** |
| **Organization** | Scattered across multiple notebooks | **Consolidated and organized** |
| **Search** | Search each notebook separately | **Search all content at once** |
| **Best for** | Keeping original separate structure | **Consolidating everything into clean organization** |
| **Input directory** | `enex-exports/` | `enex-single/` |
| **OneNote result** | 3 ENEX files = 3 notebooks | **3 ENEX files = 1 notebook with 3 sections** |

**🎯 Why Master Migration Structure is Better:**
- ✅ **Unified workspace** - All notes accessible from one place
- ✅ **Section-based organization** - Cleaner than multiple scattered notebooks  
- ✅ **Better navigation** - OneNote section tabs vs switching notebooks
- ✅ **Streamlined search** - Find anything across all your notes instantly

---

**Ready to consolidate?** Place your ENEX files here and run `npm run migrate:master`!
  - **Section**: "Travel Journal" (with all notes from Travel Journal.enex)
  - **Section**: "Recipe Collection" (with all notes from Recipe Collection.enex)
