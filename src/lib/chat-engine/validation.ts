export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export async function validateRequest(request: Request): Promise<ValidationResult> {
  try {
    // Vérifier la méthode HTTP
    if (request.method !== 'POST') {
      return {
        valid: false,
        error: 'Méthode non autorisée. Seul POST est accepté.'
      };
    }

    // Vérifier le Content-Type
    const contentType = request.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return {
        valid: false,
        error: 'Content-Type doit être application/json'
      };
    }

    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : 'Erreur de validation inconnue'
    };
  }
}