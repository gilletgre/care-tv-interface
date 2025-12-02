import React, { useState } from 'react';
import { Send, Image as ImageIcon, Sparkles, User, Settings, CheckCircle } from 'lucide-react';
import { generateWarmMessage } from '../services/geminiService';
import { Message, MessageType } from '../types';

interface MobileAppProps {
  onSendMessage: (msg: Omit<Message, 'id' | 'timestamp' | 'read'>) => void;
}

const MobileApp: React.FC<MobileAppProps> = ({ onSendMessage }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'profile'>('chat');
  const [inputText, setInputText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastSentId, setLastSentId] = useState<number | null>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;
    
    onSendMessage({
      type: MessageType.TEXT,
      content: inputText,
      sender: 'Moi (Famille)',
    });
    
    setInputText('');
    setLastSentId(Date.now());
    setTimeout(() => setLastSentId(null), 2000);
  };

  const handleSendPhoto = () => {
    // Simulating photo pick
    const randomId = Math.floor(Math.random() * 100) + 100;
    onSendMessage({
      type: MessageType.PHOTO,
      content: `https://picsum.photos/id/${randomId}/600/400`,
      sender: 'Moi (Famille)',
    });
    setLastSentId(Date.now());
    setTimeout(() => setLastSentId(null), 2000);
  };

  const handleMagicCompose = async () => {
    setIsGenerating(true);
    const text = await generateWarmMessage('Grand-père', 'Souhaite une bonne journée et dis que les enfants vont bien.');
    setInputText(text);
    setIsGenerating(false);
  };

  return (
    <div className="w-[360px] h-[720px] bg-white rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden flex flex-col relative">
      {/* Status Bar Mock */}
      <div className="bg-blue-600 h-8 flex justify-between items-center px-6 text-white text-xs font-semibold">
        <span>09:41</span>
        <div className="flex gap-1">
          <span>Signal</span>
          <span>WiFi</span>
          <span>100%</span>
        </div>
      </div>

      {/* App Header */}
      <div className="bg-blue-600 p-4 text-white flex justify-between items-center shadow-md z-10">
        <div>
          <h1 className="text-xl font-bold">Care Connect</h1>
          <p className="text-blue-100 text-xs">Connecté à: TV Chambre 402</p>
        </div>
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <User size={20} />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 bg-gray-50 overflow-y-auto p-4 flex flex-col gap-4">
        {activeTab === 'chat' ? (
          <>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <h3 className="font-semibold text-blue-900 mb-1">Dernières actualités</h3>
              <p className="text-sm text-blue-700">Papy a regardé "Nature Zen" pendant 2 heures aujourd'hui.</p>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center opacity-50">
              <Send size={48} className="text-gray-300 mb-2" />
              <p className="text-gray-400 text-sm text-center">Partagez des moments<br/>avec vos proches</p>
            </div>

            {lastSentId && (
              <div className="animate-fade-in-up bg-green-100 text-green-800 p-3 rounded-lg flex items-center gap-2 text-sm justify-center">
                <CheckCircle size={16} />
                Message envoyé sur la TV !
              </div>
            )}
          </>
        ) : (
          <div className="p-4">
            <h2 className="text-lg font-bold mb-4">Paramètres</h2>
            <div className="space-y-2">
              <div className="p-3 bg-white rounded shadow-sm">Profil Utilisateur</div>
              <div className="p-3 bg-white rounded shadow-sm">Gestion TV</div>
              <div className="p-3 bg-white rounded shadow-sm">Notifications</div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      {activeTab === 'chat' && (
        <div className="p-4 bg-white border-t border-gray-100">
          <div className="flex gap-2 mb-3">
             <button 
                onClick={handleSendPhoto}
                className="flex items-center justify-center w-12 h-12 bg-purple-100 text-purple-600 rounded-full hover:bg-purple-200 transition-colors"
                title="Envoyer une photo"
              >
                <ImageIcon size={20} />
              </button>
             <button 
                onClick={handleMagicCompose}
                disabled={isGenerating}
                className={`flex-1 bg-amber-100 text-amber-700 rounded-full px-4 text-sm font-medium flex items-center justify-center gap-2 hover:bg-amber-200 transition-colors ${isGenerating ? 'opacity-50' : ''}`}
              >
                <Sparkles size={16} />
                {isGenerating ? 'Création...' : 'Assistant Message (IA)'}
              </button>
          </div>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Écrivez un message..."
              className="flex-1 bg-gray-100 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors shadow-lg active:scale-95"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <div className="h-16 bg-white border-t border-gray-200 flex justify-around items-center px-4 z-10">
        <button 
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'chat' ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <Send size={24} />
          <span className="text-[10px] font-medium">Partage</span>
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-blue-600' : 'text-gray-400'}`}
        >
          <Settings size={24} />
          <span className="text-[10px] font-medium">Réglages</span>
        </button>
      </div>

      {/* Home Indicator */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full"></div>
    </div>
  );
};

export default MobileApp;
