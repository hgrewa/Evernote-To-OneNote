import Evernote from 'evernote';
import { getEvernoteClient } from './evernoteClient';
import { createNotebook, createSection, createPage } from './onenoteClient';

async function migrate() {
  try {
    console.log('Starting Evernote to OneNote migration...');
    
    // Get authenticated Evernote client
    const client = await getEvernoteClient();
    console.log('Successfully authenticated with Evernote');

    const userStore = client.getUserStore();
    const noteStoreUrl = await userStore.getNoteStoreUrl();
    const noteStore = client.getNoteStore();

    const notebooks = await noteStore.listNotebooks();
    console.log('Found notebooks:', notebooks.map((nb: any) => nb.name));

    const migrationNotebook = await createNotebook('Evernote Migration');
    console.log('Created OneNote notebook:', migrationNotebook.displayName);

    for (const nb of notebooks) {
      console.log(`Processing notebook: ${nb.name}`);
      
      const section = await createSection(migrationNotebook.id, nb.name || 'Untitled Notebook');
      console.log('Created section:', nb.name);

      const filter = { notebookGuid: nb.guid };
      const resultSpec = { includeTitle: true };
      const noteList = await noteStore.findNotesMetadata(filter, 0, 100, resultSpec);
      
      console.log(`Found ${noteList.notes.length} notes in ${nb.name}`);
      
      for (const noteRef of noteList.notes) {
        try {
          const note = await noteStore.getNote(noteRef.guid, true, false, false, false);
          await createPage(section.id, note.title || 'Untitled Note', note.content || '');
          console.log(`Migrated note: ${note.title}`);
        } catch (noteError) {
          console.error(`Failed to migrate note ${noteRef.guid}:`, noteError);
        }
      }
    }
    
    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}

migrate().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
