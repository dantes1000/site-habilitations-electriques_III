/**
 * CACES® Domain Layer
 * Moteur de connaissances et d'inférence pour CACES® et autorisations
 */

import { calculerDevis, comparerCACESvsInterne, estimerCoutRecyclage } from './calculator';
import { CACES_EXECUTIVE_SUMMARY } from './knowledge';
import { CACES_SYSTEM_PROMPT, CACES_QUERY_CLASSIFIER } from './prompts.ts';
import { CACESDomain } from '../../universal-domain-engine';
import KNOWLEDGE_BASE from './knowledge-base';

export class CACESModule extends CACESDomain {
  constructor() { super(KNOWLEDGE_BASE); }
}