import { EnexParser } from './enexParser';

async function testEnexParser() {
  try {
    console.log('Testing ENEX Parser...');
    
    const parser = new EnexParser();
    const notebooks = await parser.parseEnexDirectory('./enex-exports');
    
    console.log(`\nFound ${notebooks.length} notebook(s):`);
    
    for (const notebook of notebooks) {
      console.log(`\n📔 Notebook: ${notebook.name}`);
      console.log(`   Notes: ${notebook.notes.length}`);
      
      for (const note of notebook.notes) {
        console.log(`   📝 ${note.title}`);
        console.log(`      Created: ${note.created.toLocaleDateString()}`);
        console.log(`      Tags: ${note.tags.join(', ') || 'none'}`);
        console.log(`      Content preview: ${note.content.substring(0, 100)}...`);
      }
    }
    
    console.log('\n✅ ENEX Parser test completed successfully!');
    
  } catch (error) {
    console.error('❌ ENEX Parser test failed:', error);
  }
}

testEnexParser();
