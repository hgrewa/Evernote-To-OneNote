import * as fs from 'fs-extra';
import * as path from 'path';
import { DOMParser } from 'xmldom';

export interface ParsedNote {
  title: string;
  content: string;
  created: Date;
  updated: Date;
  tags: string[];
  attributes?: {
    source?: string;
    sourceUrl?: string;
    author?: string;
  };
}

export interface ParsedNotebook {
  name: string;
  notes: ParsedNote[];
}

export class EnexParser {
  
  /**
   * Parse all ENEX files from a directory
   */
  async parseEnexDirectory(directoryPath: string): Promise<ParsedNotebook[]> {
    const notebooks: ParsedNotebook[] = [];
    
    if (!await fs.pathExists(directoryPath)) {
      throw new Error(`Directory does not exist: ${directoryPath}`);
    }

    const files = await fs.readdir(directoryPath);
    const enexFiles = files.filter(file => file.toLowerCase().endsWith('.enex'));

    if (enexFiles.length === 0) {
      throw new Error(`No .enex files found in directory: ${directoryPath}`);
    }

    console.log(`Found ${enexFiles.length} ENEX files to process`);

    for (const filename of enexFiles) {
      const filePath = path.join(directoryPath, filename);
      console.log(`Processing: ${filename}`);
      
      try {
        const notebook = await this.parseEnexFile(filePath);
        notebooks.push(notebook);
      } catch (error) {
        console.error(`Error processing ${filename}:`, error);
        // Continue with other files
      }
    }

    return notebooks;
  }

  /**
   * Parse a single ENEX file
   */
  async parseEnexFile(filePath: string): Promise<ParsedNotebook> {
    const content = await fs.readFile(filePath, 'utf-8');
    const filename = path.basename(filePath, '.enex');
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, 'text/xml');
    
    // Get notebook name (use filename if not found in XML)
    const exportElement = doc.getElementsByTagName('en-export')[0];
    let notebookName = filename;
    
    if (exportElement) {
      const exportDate = exportElement.getAttribute('export-date');
      console.log(`Export date: ${exportDate}`);
    }

    // Parse notes
    const noteElements = doc.getElementsByTagName('note');
    const notes: ParsedNote[] = [];

    for (let i = 0; i < noteElements.length; i++) {
      const noteElement = noteElements[i];
      
      try {
        const note = this.parseNoteElement(noteElement);
        notes.push(note);
      } catch (error) {
        console.error(`Error parsing note ${i + 1} in ${filename}:`, error);
        // Continue with other notes
      }
    }

    console.log(`Parsed ${notes.length} notes from ${filename}`);

    return {
      name: notebookName,
      notes
    };
  }

  /**
   * Parse a single note element
   */
  private parseNoteElement(noteElement: Element): ParsedNote {
    const getTextContent = (tagName: string): string => {
      const element = noteElement.getElementsByTagName(tagName)[0];
      return element ? element.textContent || '' : '';
    };

    const getDateContent = (tagName: string): Date => {
      const dateStr = getTextContent(tagName);
      if (!dateStr) return new Date();
      
      // Parse Evernote date format (e.g., "20250101T120000Z")
      try {
        // Convert from "20250101T120000Z" to "2025-01-01T12:00:00Z"
        const formattedDate = dateStr.replace(/(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z/, '$1-$2-$3T$4:$5:$6Z');
        return new Date(formattedDate);
      } catch (error) {
        console.warn(`Failed to parse date "${dateStr}":`, error);
        return new Date();
      }
    };

    // Extract basic note information
    const title = getTextContent('title') || 'Untitled Note';
    const content = getTextContent('content') || '';
    const created = getDateContent('created');
    const updated = getDateContent('updated');

    // Extract tags
    const tags: string[] = [];
    const tagElements = noteElement.getElementsByTagName('tag');
    for (let i = 0; i < tagElements.length; i++) {
      const tag = tagElements[i].textContent;
      if (tag) {
        tags.push(tag.trim());
      }
    }

    // Extract note attributes
    const attributes: any = {};
    const noteAttributesElement = noteElement.getElementsByTagName('note-attributes')[0];
    if (noteAttributesElement) {
      attributes.source = getTextContent('source');
      attributes.sourceUrl = getTextContent('source-url');
      attributes.author = getTextContent('author');
    }

    // Convert ENML content to HTML for OneNote
    const htmlContent = this.convertEnmlToHtml(content);

    return {
      title,
      content: htmlContent,
      created,
      updated,
      tags,
      attributes
    };
  }

  /**
   * Convert ENML (Evernote Markup Language) to HTML suitable for OneNote
   */
  private convertEnmlToHtml(enmlContent: string): string {
    if (!enmlContent.trim()) {
      return '<p>Empty note</p>';
    }

    let html = enmlContent;

    // Remove ENML DOCTYPE and XML declarations
    html = html.replace(/<\?xml[^>]*>/gi, '');
    html = html.replace(/<!DOCTYPE[^>]*>/gi, '');

    // Convert ENML tags to HTML
    html = html.replace(/<en-note[^>]*>/gi, '<div>');
    html = html.replace(/<\/en-note>/gi, '</div>');
    html = html.replace(/<en-media[^>]*>/gi, '<p>[Media content - not supported in migration]</p>');
    html = html.replace(/<en-crypt[^>]*>.*?<\/en-crypt>/gi, '<p>[Encrypted content - not supported in migration]</p>');
    html = html.replace(/<en-todo[^>]*>/gi, '<input type="checkbox">');

    // Clean up common formatting issues
    html = html.replace(/style="[^"]*"/gi, ''); // Remove inline styles that might not work in OneNote
    html = html.replace(/<div><br[^>]*><\/div>/gi, '<br>'); // Simplify empty divs
    
    // Ensure we have valid HTML structure
    if (!html.includes('<p>') && !html.includes('<div>') && !html.includes('<br>')) {
      html = `<p>${html}</p>`;
    }

    return html;
  }
}
