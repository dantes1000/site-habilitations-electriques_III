import { EngineCore } from '../../core/engine-core';
import type { ChatResponse, ChatContext } from '../../core/types';
import { AIPRDomain } from '../../universal-domain-engine';
import KNOWLEDGE_BASE from './knowledge-base';

export class AIPRModule extends AIPRDomain {
  constructor() { super(KNOWLEDGE_BASE); }
}