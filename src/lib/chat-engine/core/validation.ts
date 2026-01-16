export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export async function validateRequest(request: Request): Promise<ValidationResult> {
  try {
    if (request.method !== 'POST') {
      return { valid: false, error: 'Méthode non autorisée' };
    }
    
    const contentType = request.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      return { valid: false, error: 'Content-Type doit être application/json' };
    }
    
    const body = await request.json();
    
    if (!body.messages || !Array.isArray(body.messages)) {
      return { valid: false, error: 'Messages invalides' };
    }
    
    if (!body.conversationId || typeof body.conversationId !== 'string') {
      return { valid: false, error: 'conversationId invalide' };
    }
    
    return { valid: true };
  } catch (error) {
    return { valid: false, error: 'Erreur de validation' };
  }
}