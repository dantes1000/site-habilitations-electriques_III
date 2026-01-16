import { EngineCore } from '../../core/engine-core';
import type { ChatResponse, ChatContext } from '../../core/types';
import { UniversalQualifier, type UniversalProfile, type DomainType } from './universal-qualifier';

/**
 * MOTEUR DE DOMAINE UNIVERSEL
 * Template réutilisable pour TOUS les domaines
 */
export class UniversalDomainEngine extends EngineCore {
  protected domainType: DomainType;
  protected domainName: string;
  protected knowledgeBase: any;
  private userProfile: UniversalProfile | null = null;
  
  constructor(domainType: DomainType, domainName: string, knowledgeBase: any) {
    super();
    this.domainType = domainType;
    this.domainName = domainName;
    this.knowledgeBase = knowledgeBase;
  }
  
  detectIntent(userMessage: string): string {
    const lower = userMessage.toLowerCase();
    
    if (this.extractEmail(lower)) return 'collect_email';
    if (this.isFAQQuestion(lower)) return 'faq_inquiry';
    
    const formationId = this.detectFormation(lower);
    if (formationId) return 'formation_details';
    
    if (lower.includes('prix') || lower.includes('tarif') || lower.includes('coût')) return 'price_inquiry';
    if (lower.includes('devis')) return 'quote_request';
    
    return 'general';
  }
  
  async processMessage(userMessage: string, context: ChatContext): Promise<ChatResponse> {
    // ÉTAPE 1 : QUALIFIER L'UTILISATEUR
    if (!this.userProfile) {
      this.userProfile = UniversalQualifier.qualify(userMessage, this.domainType);
      console.log(`👤 [${this.domainType}] Profile:`, this.userProfile);
    }
    
    const intent = this.detectIntent(userMessage);
    
    // ÉTAPE 2 : CLARIFIER SI PROFIL INCONNU
    if (this.userProfile.profileType === 'inconnu' && intent !== 'collect_email') {
      return this.requestClarification(userMessage);
    }
    
    // ÉTAPE 3 : CONSTRUIRE CONTEXTE + APPELER CLAUDE
    const enrichedContext = this.buildEnrichedContext(userMessage, intent);
    const response = await this.callClaude(userMessage, enrichedContext);
    
    return {
      message: response,
      nextState: intent,
      data: this.extractStructuredData(userMessage, intent),
      requiresAction: false
    };
  }
  
  /**
   * Demande clarification si profil inconnu
   */
  private requestClarification(userMessage: string): ChatResponse {
    const questions = UniversalQualifier.getClarificationQuestions(this.domainType, this.userProfile!);
    
    return {
      message: `Pour vous proposer la formation la plus adaptée, j'ai besoin de quelques précisions :

${questions.map((q, i) => `${i + 1}. ${q}`).join('\n')}

Pouvez-vous me donner ces informations ?`,
      nextState: 'awaiting_clarification',
      data: { profile: this.userProfile },
      requiresAction: true
    };
  }
  
  /**
   * CONSTRUCTION DU CONTEXTE ENRICHI
   * Logique commune à tous les domaines
   */
  protected buildEnrichedContext(userMessage: string, intent: string): string {
    const profile = this.userProfile!;
    const explanation = UniversalQualifier.getExplanation(profile);
    
    let context = `Tu es un expert en formations professionnelles chez Habilitelec Formations.
Domaine actuel : **${this.domainType.toUpperCase()}**

🎯 **PROFIL UTILISATEUR DÉTECTÉ :**
- Type : **${profile.profileType.toUpperCase()}**
- Niveau : ${profile.niveau}
- Besoins : ${profile.besoins.join(', ')}
- Formations recommandées : **${profile.formations_recommandees.join(', ')}**
${profile.contexte ? `- Contexte : ${profile.contexte}` : ''}

📋 **EXPLICATION PROFIL :**
${explanation}

${this.getDomainSpecificRules(profile)}

**RÈGLES GÉNÉRALES :**
1. Réponds UNIQUEMENT en français
2. Utilise les informations EXACTES de KNOWLEDGE_BASE
3. Cite tes sources (normes, Code du travail, INRS)
4. NE propose JAMAIS de dates spécifiques
5. Pour tarifs : estimation + "contactez-nous pour devis précis"
6. Corrige gentiment les idées fausses avec sources
7. Termine par une question pour avancer

**ACCÈS À LA BASE DE CONNAISSANCES :**
Tu as accès à KNOWLEDGE_BASE.${this.domainType} avec :
- formations : Toutes les formations disponibles
- faq : Questions fréquentes
- tarifs : Grilles tarifaires
- references : Documents officiels`;
    
    // Ajouter infos spécifiques selon intent
    context += this.addIntentSpecificContext(userMessage, intent);
    
    return context;
  }
  
  /**
   * RÈGLES SPÉCIFIQUES PAR DOMAINE
   * Override dans les classes enfants si nécessaire
   */
  protected getDomainSpecificRules(profile: UniversalProfile): string {
    const rules: Record<DomainType, Record<string, string>> = {
      electrique: {
        non_electricien: `
⚡ **RÈGLES SPÉCIFIQUES NON-ÉLECTRICIEN :**
✅ Proposer : BS-BE Manœuvre, B0-H0
❌ NE JAMAIS proposer : B1, B2, BC, BR (électriciens uniquement)
❌ NE JAMAIS dire "H0 permet travaux électriques" (FAUX)
✅ Insister : "interventions élémentaires" pas "travaux électriques"`,
        
        electricien: `
🔧 **RÈGLES SPÉCIFIQUES ÉLECTRICIEN :**
✅ Proposer : B1-B2-BC-BR selon activité
✅ Mentionner : consignation, modifications installations
❌ Ne pas confondre avec BS (pour non-électriciens)`
      },
      
      caces: {
        debutant: `
🚜 **RÈGLES SPÉCIFIQUES DÉBUTANT CACES :**
✅ Formation INITIALE complète
✅ Durée : 21-70h selon engin
✅ Aucune expérience requise
✅ Examen théorique + pratique`,
        
        experimente: `
🔄 **RÈGLES SPÉCIFIQUES RECYCLAGE CACES :**
✅ Formation RECYCLAGE (7-21h)
✅ Validité CACES : 5 ans
✅ Recyclage AVANT expiration recommandé`
      },
      
      aipr: {
        operateur: `
👷 **RÈGLES SPÉCIFIQUES AIPR OPÉRATEUR :**
✅ Pour personnel terrain
✅ Durée : 1 jour (7h)
✅ QCM final obligatoire`,
        
        encadrant: `
👔 **RÈGLES SPÉCIFIQUES AIPR ENCADRANT :**
✅ Pour chefs d'équipe
✅ Durée : 1 jour (7h)
✅ Niveau supérieur à opérateur`,
        
        concepteur: `
📐 **RÈGLES SPÉCIFIQUES AIPR CONCEPTEUR :**
✅ Pour bureaux d'études
✅ Durée : 1 jour (7h)
✅ Focus réglementation DT-DICT`
      },
      
      sst: {
        initial: `
🚑 **RÈGLES SPÉCIFIQUES SST INITIAL :**
✅ Formation complète 2 jours (14h)
✅ Aucun prérequis
✅ Certificat SST valable 2 ans`,
        
        recyclage: `
♻️ **RÈGLES SPÉCIFIQUES SST MAC :**
✅ Recyclage 1 jour (7h)
✅ Obligatoire tous les 2 ans
✅ Avant expiration du certificat`
      },
      
      echafaudage: {
        montage: `
🏗️ **RÈGLES SPÉCIFIQUES MONTAGE ÉCHAFAUDAGE :**
✅ Formation 3-5 jours selon type
✅ Théorie + pratique intensive
✅ R408 fixe ou R457 roulant`,
        
        utilisation: `
🪜 **RÈGLES SPÉCIFIQUES UTILISATION ÉCHAFAUDAGE :**
✅ Formation 1 jour (7h)
✅ Pour utilisateurs seulement
✅ Vérifications avant usage`
      }
    };
    
    return rules[this.domainType]?.[profile.profileType] || '';
  }
  
  /**
   * Ajoute contexte selon l'intent
   */
  protected addIntentSpecificContext(userMessage: string, intent: string): string {
    let context = '';
    
    if (intent === 'faq_inquiry' && this.knowledgeBase.utils?.searchFaq) {
      const faqResults = this.knowledgeBase.utils.searchFaq(userMessage);
      if (faqResults.length > 0) {
        context += `\n\n📚 **FAQ PERTINENTES :**`;
        faqResults.slice(0, 3).forEach((faq: any, i: number) => {
          context += `\n${i + 1}. ${faq.question}\n   ${faq.reponse}`;
        });
      }
    }
    
    if (intent === 'formation_details') {
      const formationId = this.detectFormation(userMessage.toLowerCase());
      if (formationId && this.knowledgeBase.utils?.getFormation) {
        const formation = this.knowledgeBase.utils.getFormation(formationId);
        if (formation) {
          context += `\n\n📋 **FORMATION ${formationId} :**`;
          context += `\nNom: ${formation.nom}`;
          context += `\nDescription: ${formation.description || ''}`;
          
          // Vérifier adéquation avec profil
          if (!this.isFormationAdaptee(formationId)) {
            context += `\n\n⚠️ ATTENTION : Cette formation (${formationId}) ne semble PAS adaptée au profil ${this.userProfile?.profileType}. Propose plutôt ${this.userProfile?.formations_recommandees.join(' ou ')}.`;
          }
        }
      }
    }
    
    return context;
  }
  
  /**
   * Vérifie si formation adaptée au profil
   */
  protected isFormationAdaptee(formationId: string): boolean {
    return this.userProfile?.formations_recommandees.some(f => 
      formationId.toUpperCase().includes(f.toUpperCase())
    ) || false;
  }
  
  protected detectFormation(userMessage: string): string | null {
    if (!this.knowledgeBase.utils?.getFormationIds) return null;
    
    const formationIds = this.knowledgeBase.utils.getFormationIds();
    
    for (const id of formationIds) {
      if (userMessage.includes(id.toLowerCase())) return id;
      
      const formation = this.knowledgeBase.utils.getFormation(id);
      if (formation?.nom?.toLowerCase().includes(userMessage)) return id;
    }
    
    return null;
  }
  
  protected isFAQQuestion(userMessage: string): boolean {
    const faqKeywords = [
      'quoi', 'comment', 'pourquoi', 'quand', 'qui', 'combien',
      'durée', 'validité', 'obligation', 'obligatoire', 'réglementation'
    ];
    
    return faqKeywords.some(kw => userMessage.includes(kw));
  }
  
  protected extractStructuredData(userMessage: string, intent: string): any {
    return {
      domain: this.domainType,
      intent,
      userProfile: this.userProfile,
      timestamp: new Date().toISOString(),
      email: this.extractEmail(userMessage),
      participants: this.extractNumbers(userMessage)[0]
    };
  }
}

// ========================================================================
// CLASSES SPÉCIFIQUES PAR DOMAINE (héritent de UniversalDomainEngine)
// ========================================================================

export class ElectriqueDomain extends UniversalDomainEngine {
  constructor(knowledgeBase: any) {
    super('electrique', 'Habilitations Électriques', knowledgeBase);
  }
}

export class CACESDomain extends UniversalDomainEngine {
  constructor(knowledgeBase: any) {
    super('caces', 'CACES', knowledgeBase);
  }
}

export class AIPRDomain extends UniversalDomainEngine {
  constructor(knowledgeBase: any) {
    super('aipr', 'AIPR', knowledgeBase);
  }
}

export class SSTDomain extends UniversalDomainEngine {
  constructor(knowledgeBase: any) {
    super('sst', 'SST', knowledgeBase);
  }
}

export class EchafaudageDomain extends UniversalDomainEngine {
  constructor(knowledgeBase: any) {
    super('echafaudage', 'Échafaudages', knowledgeBase);
  }
}
