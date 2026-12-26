import 'react';

declare module 'react' {
  interface CSSProperties {
    /** Place in a row of things that come in one after the other (index.css). */
    '--i'?: number;
  }
}
