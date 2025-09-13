'use client';

import { useState } from 'react';

export default function ChatbotTestPage() {
  const [clicked, setClicked] = useState(false);

  const handleChatbotClick = () => {
    console.log('Chatbot button clicked!');
    setClicked(true);
    alert('Chatbot button is working!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <h1 className="text-3xl font-bold text-white mb-4">Chatbot Test Page</h1>
      <p className="text-white mb-4">Button clicked: {clicked ? 'Yes' : 'No'}</p>
      
      {/* Test Chatbot Button */}
      <div className="fixed bottom-6 right-6">
        <button 
          onClick={handleChatbotClick}
          className="w-14 h-14 glass-effect text-white rounded-full shadow-lg hover:bg-white/10 transition-colors flex items-center justify-center"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
