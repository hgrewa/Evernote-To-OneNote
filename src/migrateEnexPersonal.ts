import { EnexParser } from './enexParser';
import { createNotebookPersonal, createSectionPersonal, createPagePersonal } from './onenotePersonal';
import * as path from 'path';

async function migrateFromEnexToPersonal() {
  try {
    // Get ENEX directory from command line argument or use default
    const enexDirectory = process.argv[2] || './enex-exports';
    
    console.log('Starting ENEX to Personal OneNote migration...');
    console.log(`Processing ENEX files from: ${path.resolve(enexDirectory)}`);
    console.log('Note: This will migrate to your PERSONAL Microsoft account OneNote, not work/school account');
    
    // Parse all ENEX files
    const parser = new EnexParser();
    const notebooks = await parser.parseEnexDirectory(enexDirectory);
    
    if (notebooks.length === 0) {
      console.log('No notebooks found to migrate.');
      return;
    }

    console.log(`Found ${notebooks.length} notebooks to migrate`);
    
    // Create main migration notebook in Personal OneNote
    const migrationNotebook = await createNotebookPersonal('Evernote ENEX Migration');
    console.log('Created Personal OneNote notebook:', migrationNotebook.displayName);

    let totalNotes = 0;
    let migratedNotes = 0;

    for (const notebook of notebooks) {
      console.log(`\nProcessing notebook: ${notebook.name} (${notebook.notes.length} notes)`);
      
      // Create section for this notebook
      const section = await createSectionPersonal(migrationNotebook.id, notebook.name);
      console.log(`Created section: ${notebook.name}`);

      totalNotes += notebook.notes.length;

      // Migrate each note
      for (const note of notebook.notes) {
        try {
          await createPagePersonal(section.id, note.title, note.content);
          migratedNotes++;
          console.log(`✓ Migrated: ${note.title}`);
          
          // Add small delay to avoid rate limiting
          await new Promise(resolve => setTimeout(resolve, 200));
          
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
    console.log('Migration to Personal OneNote completed!');
    console.log('\nYou can find your migrated notes at: https://www.onenote.com/');
    
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Show usage if --help is provided
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(`
Usage: npm run migrate:personal [directory]

Migrates ENEX files to Personal OneNote (consumer Microsoft account).

Arguments:
  directory    Path to directory containing .enex files (default: ./enex-exports)

Examples:
  npm run migrate:personal
  npm run migrate:personal /path/to/enex/files
  npm run migrate:personal "./my-evernote-exports"

Note: This migrates to your PERSONAL Microsoft account OneNote, not work/school.
Make sure to log in with your personal Microsoft account when prompted.
  `);
  process.exit(0);
}

migrateFromEnexToPersonal();
