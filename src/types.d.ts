declare module 'evernote' {
  export namespace Evernote {
    export class Client {
      constructor(options: { token: string; sandbox?: boolean; serviceHost?: string });
      getUserStore(): any;
      getNoteStore(): any;
    }
  }
  
  export interface Notebook {
    guid: string;
    name: string;
  }
  
  export interface Note {
    guid: string;
    title: string;
    content: string;
  }
  
  export interface NoteMetadata {
    guid: string;
    title: string;
  }
  
  export interface NoteList {
    notes: NoteMetadata[];
  }
  
  export default Evernote;
}

declare module 'oauth' {
  export class OAuth {
    constructor(
      requestUrl: string,
      accessUrl: string,
      consumerKey: string,
      consumerSecret: string,
      version: string,
      callbackUrl: string,
      signatureMethod: string
    );
    
    getOAuthRequestToken(callback: (error: any, token: string, tokenSecret: string, results: any) => void): void;
    getOAuthAccessToken(
      token: string,
      tokenSecret: string,
      verifier: string,
      callback: (error: any, accessToken: string, accessTokenSecret: string, results: any) => void
    ): void;
  }
}

declare module 'open' {
  function open(target: string, options?: any): Promise<any>;
  export = open;
}
