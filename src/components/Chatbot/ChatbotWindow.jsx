// src/components/Chatbot/ChatbotWindow.jsx
import { useState, useEffect, useRef } from 'react';
import './ChatbotWindow.css';
export default function ChatbotWindow() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState('');
  const messagesEndRef = useRef(null);
  // Initialiser ou restaurer la conversation
  useEffect(() => {
    const savedId = localStorage.getItem('habilitelec_conversation_id');
    if (savedId) {
      setConversationId(savedId);
    } else {
      const newId = 'conv_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      setConversationId(newId);
      localStorage.setItem('habilitelec_conversation_id', newId);
    }
  }, []);
  // Gestion de l'ouverture/fermeture
  useEffect(() => {
    const handleToggle = () => {
      setIsOpen(prev => !prev);
    };
    window.addEventListener('toggle-chatbot', handleToggle);
    return () => {
      window.removeEventListener('toggle-chatbot', handleToggle);
    };
  }, []);
  // Scroll vers le dernier message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  // Message de bienvenue automatique
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = {
        id: Date.now(),
        role: 'assistant',
        content: `Bonjour ! 👋 Je suis l'assistant virtuel d'Habilitelec Formations.
Je peux vous aider à créer un devis personnalisé pour vos formations en habilitation électrique.
Pour commencer, pourriez-vous me donner votre **adresse email** professionnelle ?`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length]);
const handleSubmit = async (e) => {
  e.preventDefault();
  if (!inputValue.trim() || isLoading) return;
  
  const userMessage = {
    id: Date.now(),
    role: 'user',
    content: inputValue,
    timestamp: new Date(),
  };
  
  setMessages(prev => [...prev, userMessage]);
  setInputValue('');
  setIsLoading(true);
  
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [...messages.map(m => ({ role: m.role, content: m.content })), 
                  { role: 'user', content: inputValue }],
        conversationId,
        quoteData: {}
      })
    });
    
    if (!response.ok) throw new Error('API error');
    
    const data = await response.json();
    
    // Vérifiez que le composant est toujours monté
    if (!isOpen) return;
    
    const assistantMessage = {
      id: Date.now() + 1,
      role: 'assistant',
      content: data.message,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, assistantMessage]);
    
    if (data.conversationId && data.conversationId !== conversationId) {
      setConversationId(data.conversationId);
      localStorage.setItem('habilitelec_conversation_id', data.conversationId);
    }
  } catch (error) {
    console.error('Erreur API:', error);
    // Vérifiez que le composant est toujours monté
    if (isOpen) {
      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: "Désolé, une erreur s'est produite. Réessayez ou contactez-nous directement.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  } finally {
    if (isOpen) {
      setIsLoading(false);
    }
  }
};
  const handleQuickReply = (reply) => {
    setInputValue(reply);
    // Déclencher l'envoi après un court délai
    setTimeout(() => {
      const fakeEvent = { preventDefault: () => {} };
      handleSubmit(fakeEvent);
    }, 100);
  };
  if (!isOpen) {
    return null;
  }
  return (
    <div className="chatbot-window">
      {/* Header */}
      <div className="chatbot-header">
        <div className="chatbot-title">
          <div className="chatbot-icon">⚡</div>
          <div>
            <h3>Assistant Devis Habilitelec</h3>
            <p>Formations habilitations électriques</p>
          </div>
        </div>
        <button 
          className="chatbot-close"
          onClick={() => setIsOpen(false)}
          aria-label="Fermer le chat"
        >
          ×
        </button>
      </div>
      {/* Messages */}
      <div className="chatbot-messages">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`message ${msg.role}`}
          >
            <div className="message-content">
              {msg.content.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <div className="message-time">
              {msg.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message assistant">
            <div className="message-content typing">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      {/* Quick Replies */}
      {messages.length > 0 && !isLoading && (
        <div className="quick-replies">
          {['OUI', 'NON', 'B0-H0V', 'BS-BE', '3 personnes'].map((reply, index) => (
            <button
              key={index}
              className="quick-reply"
              onClick={() => handleQuickReply(reply)}
            >
              {reply}
            </button>
          ))}
        </div>
      )}
      {/* Input */}
      <form className="chatbot-input" onSubmit={handleSubmit}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Tapez votre message..."
          disabled={isLoading}
          autoComplete="off"
        />
        <button 
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="send-button"
          aria-label="Envoyer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </form>
      {/* Footer */}
      <div className="chatbot-footer">
        <small>💡 Conseil : Utilisez les boutons rapides pour une réponse plus rapide</small>
      </div>
    </div>
  );
}
