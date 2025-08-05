import { EnexParser } from './enexParser';
import { createNotebook, createSection, createPage } from './onenoteClient';
import * as path from 'path';

async function migrateFromEnex() {
  try {
    // Get ENEX directory from command line argument or use default
    const enexDirectory = process.argv[2] || './enex-exports';
    
    console.log('Starting ENEX to OneNote migration...');
    console.log(`Processing ENEX files from: ${path.resolve(enexDirectory)}`);
    
    // Parse all ENEX files
    const parser = new EnexParser();
    const notebooks = await parser.parseEnexDirectory(enexDirectory);
    
    if (notebooks.length === 0) {
      console.log('No notebooks found to migrate.');
      return;
    }

    console.log(`Found ${notebooks.length} notebooks to migrate`);
    
    // Create main migration notebook in OneNote
    const migrationNotebook = await createNotebook('Evernote ENEX Migration');
    console.log('Created OneNote notebook:', migrationNotebook.displayName);

    let totalNotes = 0;
    let migratedNotes = 0;

    for (const notebook of notebooks) {
      console.log(`\nProcessing notebook: ${notebook.name} (${notebook.notes.length} notes)`);
      
      // Create section for this notebook
      const section = await createSection(migrationNotebook.id, notebook.name);
      console.log(`Created section: ${notebook.name}`);

      totalNotes += notebook.notes.length;

      // Migrate each note
      for (const note of notebook.notes) {
        try {
          await createPage(section.id, note.title, note.content);
          migratedNotes++;
          console.log(`✓ Migrated: ${note.title}`);
          
          // Add small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 100));
          
        } catch (noteError) {
          console.error(`✗ Failed to migrate note "${note.title}":`, noteError);
        }
      }
    }
    
    console.log('\n=== Migration Summary ===');
    console.log(`Total notebooks: ${notebooks.length}`);
    console.log(`Total notes found: ${totalNotes}`);
    console.log(`Notes migrated: ${migratedNotes}`);
    console.log(`Notes failed: ${totalNotes - migratedNotes}`);
    console.log('Migration completed!');
    
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Show usage if --help is provided
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
Usage: npm run migrate:enex [directory]

Migrates ENEX files to OneNote.

Arguments:
  directory    Path to directory containing .enex files (default: ./enex-exports)

Examples:
  npm run migrate:enex
  npm run migrate:enex /path/to/enex/files
  npm run migrate:enex "./my-evernote-exports"

Note: Make sure your OneNote credentials are configured in .env file.
  `);
  process.exit(0);
}

migrateFromEnex();
