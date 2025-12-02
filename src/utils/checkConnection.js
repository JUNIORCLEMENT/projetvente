// Vérifier la connexion au backend
export const checkBackendConnection = async () => {
  try {
    const API_URL = 'http://192.168.1.135:3000';
    
    const response = await fetch(API_URL, {
      method: 'GET',
      timeout: 5000,
    });

    if (response.ok) {
      return { connected: true };
    }

    return { 
      connected: false, 
      error: 'Le serveur ne répond pas correctement' 
    };
  } catch (error) {
    console.error('Erreur connexion backend:', error);
    
    if (error.message.includes('Network request failed')) {
      return { 
        connected: false, 
        error: 'Impossible de contacter le serveur.\n\nVérifiez que :\n1. Le backend est démarré (npm run dev)\n2. L\'adresse IP est correcte\n3. Vous êtes sur le même réseau WiFi' 
      };
    }
    
    return { 
      connected: false, 
      error: 'Erreur de connexion au serveur' 
    };
  }
};
