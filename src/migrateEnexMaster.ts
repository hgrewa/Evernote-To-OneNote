import * as fs from 'fs-extra';
import * as path from 'path';
import { ParsedNote, ParsedNotebook, EnexParser } from './enexParser';
import { getPersonalOneNoteToken, createNotebookPersonal, createSectionPersonal, createPagePersonal } from './onenotePersonal';

interface MasterNotebook {
  name: string;
  sections: {
    name: string;
    notes: ParsedNote[];
  }[];
}

async function combineEnexFiles(inputDirectory: string, outputDirectory: string): Promise<MasterNotebook> {
  console.log(`\nCombining ENEX files from: ${inputDirectory}`);
  console.log(`Output will be saved to: ${outputDirectory}`);
  
  const files = await fs.readdir(inputDirectory);
  const enexFiles = files.filter(file => file.toLowerCase().endsWith('.enex'));
  
  if (enexFiles.length === 0) {
    throw new Error(`No ENEX files found in ${inputDirectory}`);
  }
  
  console.log(`Found ${enexFiles.length} ENEX files to combine:`);
  enexFiles.forEach(file => console.log(`  - ${file}`));
  
  const masterNotebook: MasterNotebook = {
    name: 'Evernote Master Migration',
    sections: []
  };
  
  // Process each ENEX file
  for (const enexFile of enexFiles) {
    const filePath = path.join(inputDirectory, enexFile);
    console.log(`\nProcessing: ${enexFile}`);
    
    try {
      const parser = new EnexParser();
      const notebook = await parser.parseEnexFile(filePath);
      
      // Use filename (without .enex) as section name
      const sectionName = path.basename(enexFile, '.enex');
      
      masterNotebook.sections.push({
        name: sectionName,
        notes: notebook.notes
      });
      
      console.log(`  Added section "${sectionName}" with ${notebook.notes.length} notes`);
    } catch (error) {
      console.error(`  Error processing ${enexFile}:`, error);
      // Continue with other files
    }
  }
  
  // Save combined data to output directory
  await saveCombinedData(masterNotebook, outputDirectory);
  
  return masterNotebook;
}

async function saveCombinedData(masterNotebook: MasterNotebook, outputDirectory: string): Promise<void> {
  // Ensure output directory exists
  await fs.ensureDir(outputDirectory);
  
  // Save summary file
  const summaryFile = path.join(outputDirectory, 'master-migration-summary.json');
  const summary = {
    notebookName: masterNotebook.name,
    totalSections: masterNotebook.sections.length,
    totalNotes: masterNotebook.sections.reduce((sum, section) => sum + section.notes.length, 0),
    sections: masterNotebook.sections.map(section => ({
      name: section.name,
      noteCount: section.notes.length,
      notesTitles: section.notes.map(note => note.title)
    })),
    timestamp: new Date().toISOString()
  };
  
  await fs.writeJson(summaryFile, summary, { spaces: 2 });
  console.log(`✓ Saved summary to: ${summaryFile}`);
}

async function createMasterOneNoteNotebook(masterNotebook: MasterNotebook): Promise<void> {
  console.log(`\n=== Creating Master OneNote Notebook ===`);
  console.log(`Notebook: ${masterNotebook.name}`);
  console.log(`Sections: ${masterNotebook.sections.length}`);
  
  const totalNotes = masterNotebook.sections.reduce((sum, section) => sum + section.notes.length, 0);
  console.log(`Total Notes: ${totalNotes}`);
  
  // Authenticate with Personal OneNote
  const accessToken = await getPersonalOneNoteToken();
  
  // Create master notebook
  console.log(`\nCreating notebook: ${masterNotebook.name}`);
  const notebookResponse = await createNotebookPersonal(masterNotebook.name);
  const notebookId = notebookResponse.id;
  console.log(`✓ Created notebook: ${masterNotebook.name}`);
  
  // Create sections and pages
  for (const section of masterNotebook.sections) {
    console.log(`\nProcessing section: ${section.name} (${section.notes.length} notes)`);
    
    // Create section
    const sectionResponse = await createSectionPersonal(notebookId, section.name);
    const sectionId = sectionResponse.id;
    console.log(`✓ Created section: ${section.name}`);
    
    // Create pages for each note
    for (const note of section.notes) {
      try {
        await createPagePersonal(sectionId, note.title, note.content);
        console.log(`  ✓ Migrated: ${note.title}`);
      } catch (error) {
        console.error(`  ✗ Failed to migrate: ${note.title}`, error);
      }
    }
    
    console.log(`✓ Completed section: ${section.name}`);
  }
  
  console.log(`\n🎉 Master migration completed!`);
  console.log(`Total sections created: ${masterNotebook.sections.length}`);
  console.log(`Total notes migrated: ${totalNotes}`);
}

async function main() {
  try {
    console.log('🚀 Starting ENEX Master Migration...');
    console.log('This will combine multiple ENEX files into one master OneNote notebook');
    
    // Get directories from command line arguments or use defaults
    const inputDirectory = process.argv[2] || path.join(__dirname, '..', 'enex-single');
    const outputDirectory = process.argv[3] || path.join(__dirname, '..', 'enex-exports');
    
    if (!await fs.pathExists(inputDirectory)) {
      throw new Error(`Input directory not found: ${inputDirectory}\nPlease create it and add your ENEX files.`);
    }
    
    // Ensure output directory exists
    await fs.ensureDir(outputDirectory);
    
    console.log(`📁 Input directory: ${inputDirectory}`);
    console.log(`📁 Output directory: ${outputDirectory}`);
    
    // Combine ENEX files
    const masterNotebook = await combineEnexFiles(inputDirectory, outputDirectory);
    
    if (masterNotebook.sections.length === 0) {
      throw new Error('No valid ENEX files found to process');
    }
    
    // Create master OneNote notebook
    await createMasterOneNoteNotebook(masterNotebook);
    
    console.log(`\n✅ Master migration completed successfully!`);
    console.log(`📋 Summary saved to: ${outputDirectory}/master-migration-summary.json`);
    console.log(`🌐 You can find your combined notebook at: https://www.onenote.com/`);
    
  } catch (error) {
    console.error('\n❌ Master migration failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}
