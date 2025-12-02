import React from 'react';
import { AppState, ViewMode, MessageType, Message } from '../types';
import { CHANNELS, MENU_ITEMS } from '../constants';
import { Tv, Mail, Image as ImageIcon, Settings, Clock, Wifi } from 'lucide-react';

interface TVInterfaceProps {
  state: AppState;
}

const Header: React.FC<{ title: string }> = ({ title }) => (
  <div className="h-20 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center px-8 pt-4 absolute top-0 left-0 w-full z-20">
    <div className="flex items-center gap-4">
      <h1 className="text-3xl font-bold text-white drop-shadow-md">{title}</h1>
    </div>
    <div className="flex items-center gap-6 text-white/90">
       <Wifi size={24} />
       <div className="flex items-center gap-2">
          <Clock size={24} />
          <span className="text-2xl font-mono">14:30</span>
       </div>
    </div>
  </div>
);

const SelectionRing: React.FC<{ active: boolean, children: React.ReactNode, className?: string }> = ({ active, children, className }) => (
  <div className={`transition-all duration-200 ${active ? 'ring-8 ring-yellow-400 transform scale-105 z-10 shadow-xl' : 'opacity-90'} rounded-xl ${className}`}>
    {children}
  </div>
);

// -- Views defined outside main component for performance --

const HomeView: React.FC<{ state: AppState }> = ({ state }) => {
  return (
    <div className="flex-1 bg-slate-900 flex flex-col relative h-full">
      <Header title="Bienvenue Pierre" />
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="grid grid-cols-2 gap-8 w-full max-w-4xl">
          {MENU_ITEMS.map((item, index) => {
            const isActive = state.selectedMenuIndex === index;
            const Icon = item.id === 'tv' ? Tv : item.id === 'messages' ? Mail : item.id === 'photos' ? ImageIcon : Settings;
            const unreadCount = state.messages.filter(m => !m.read).length;

            return (
              <SelectionRing key={item.id} active={isActive} className="w-full">
                <div className={`${item.color} h-48 rounded-xl flex items-center gap-6 px-8 relative overflow-hidden`}>
                  <div className="bg-white/20 p-6 rounded-full">
                    <Icon size={48} className="text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-white mb-2">{item.label}</span>
                    {item.id === 'messages' && unreadCount > 0 && (
                      <span className="text-yellow-300 font-bold text-lg animate-pulse">
                        {unreadCount} Nouveaux messages
                      </span>
                    )}
                  </div>
                  {/* Background decoration */}
                  <Icon size={200} className="absolute -right-10 -bottom-10 text-white/10" />
                </div>
              </SelectionRing>
            );
          })}
        </div>
      </div>
      <div className="h-16 bg-slate-800 flex items-center justify-center text-slate-400 gap-4">
         <span className="uppercase tracking-widest text-sm">Utilisez les flèches pour naviguer</span>
         <div className="flex gap-1">
           <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
           <div className="w-2 h-2 rounded-full bg-slate-600"></div>
           <div className="w-2 h-2 rounded-full bg-slate-600"></div>
         </div>
      </div>
    </div>
  );
};

const LiveTVView: React.FC<{ state: AppState }> = ({ state }) => {
  const channel = CHANNELS[state.currentChannelIndex] || CHANNELS[0];
  
  return (
    <div className="w-full h-full relative bg-black">
      <img 
        src={channel.image} 
        alt={channel.name} 
        className="w-full h-full object-cover opacity-90"
      />
      
      {/* TV Overlay UI */}
      <div className="absolute top-8 right-8 flex flex-col items-end">
        <div className="text-white font-bold text-4xl drop-shadow-lg shadow-black">{channel.name}</div>
        <div className="text-yellow-400 font-semibold text-xl uppercase tracking-wide drop-shadow-md">{channel.category}</div>
      </div>

      {/* Volume Indicator (Mock) */}
      {state.volume > 0 && (
        <div className="absolute left-8 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-md p-4 rounded-2xl flex flex-col items-center gap-2 transition-opacity duration-500">
           <div className="w-4 h-32 bg-gray-600 rounded-full relative overflow-hidden">
              <div 
                className="absolute bottom-0 left-0 w-full bg-green-500 transition-all duration-200" 
                style={{ height: `${state.volume}%`}}
              ></div>
           </div>
           <span className="text-white font-mono">{state.volume}</span>
        </div>
      )}

      <div className="absolute bottom-12 left-0 w-full px-12">
         <div className="bg-gradient-to-t from-black/90 to-transparent p-6 rounded-xl">
           <h2 className="text-white text-2xl font-bold">En direct : Découverte du Monde</h2>
           <div className="w-full h-1 bg-gray-700 mt-4 rounded-full overflow-hidden">
             <div className="h-full bg-red-600 w-1/3"></div>
           </div>
           <div className="flex justify-between text-gray-300 text-sm mt-1">
             <span>14:00</span>
             <span>15:30</span>
           </div>
         </div>
      </div>
    </div>
  );
};

const MessagesView: React.FC<{ state: AppState }> = ({ state }) => {
  const messages = state.messages;
  const activeMsg = messages[state.selectedMenuIndex] || null;

  return (
    <div className="flex-1 bg-slate-900 flex flex-col h-full relative">
      <Header title="Messages de la Famille" />
      <div className="flex-1 flex gap-8 p-8 mt-12 overflow-hidden">
         {/* List Side */}
         <div className="w-1/3 flex flex-col gap-4 overflow-y-auto pr-2 no-scrollbar">
            {messages.length === 0 && (
              <div className="text-slate-500 text-xl text-center mt-20">Aucun message pour le moment.</div>
            )}
            {messages.map((msg, idx) => (
              <SelectionRing key={msg.id} active={idx === state.selectedMenuIndex}>
                <div className={`p-6 rounded-xl cursor-pointer transition-colors ${idx === state.selectedMenuIndex ? 'bg-white text-slate-900' : 'bg-slate-800 text-slate-300'}`}>
                  <div className="flex justify-between items-start mb-2">
                     <span className="font-bold text-lg">{msg.sender}</span>
                     <span className="text-sm opacity-60">
                       {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                     </span>
                  </div>
                  <div className="flex items-center gap-2">
                     {msg.type === MessageType.PHOTO && <ImageIcon size={16} />}
                     <p className="truncate text-lg">{msg.type === MessageType.TEXT ? msg.content : "Une photo a été partagée"}</p>
                  </div>
                </div>
              </SelectionRing>
            ))}
         </div>

         {/* Detail Side */}
         <div className="w-2/3 bg-slate-800 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center text-center relative border border-slate-700">
            {activeMsg ? (
              <>
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-xl font-bold text-white">
                    {activeMsg.sender[0]}
                  </div>
                  <div className="text-left">
                    <div className="text-white font-bold text-xl">{activeMsg.sender}</div>
                    <div className="text-slate-400">Il y a quelques instants</div>
                  </div>
                </div>

                {activeMsg.type === MessageType.TEXT ? (
                  <p className="text-4xl leading-relaxed font-medium text-white max-w-2xl">"{activeMsg.content}"</p>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                     <img src={activeMsg.content} className="max-h-[70%] rounded-lg shadow-lg border-4 border-white mb-4" alt="Shared content" />
                     <p className="text-2xl text-white">Une belle photo de {activeMsg.sender}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="text-slate-500 text-2xl">Sélectionnez un message à gauche</div>
            )}
         </div>
      </div>
    </div>
  );
};

const PhotosView: React.FC<{ state: AppState }> = ({ state }) => {
    const photos = state.messages.filter(m => m.type === MessageType.PHOTO);
    const activePhoto = photos[state.selectedMenuIndex];

    return (
       <div className="flex-1 bg-black flex flex-col h-full relative">
          <Header title="Album Photo" />
          <div className="flex-1 flex items-center justify-center p-8">
             {photos.length === 0 ? (
               <div className="text-gray-500 text-2xl">L'album est vide. Demandez à votre famille d'envoyer des photos via l'application.</div>
             ) : (
               <div className="relative w-full h-full flex items-center justify-center">
                  {/* Navigation hints */}
                  {photos.length > 1 && <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 animate-pulse"><Settings size={48} className="rotate-90" /></div>} {/* Using generic icon for arrow */}
                  
                  <img src={activePhoto?.content} className="max-h-full max-w-full rounded shadow-2xl border-8 border-white" alt="Album" />
                  
                  <div className="absolute bottom-8 bg-black/60 text-white px-6 py-2 rounded-full backdrop-blur-md">
                     Photo {state.selectedMenuIndex + 1} sur {photos.length} • Envoyée par {activePhoto?.sender}
                  </div>
               </div>
             )}
          </div>
       </div>
    );
};

const SettingsView = () => (
  <div className="flex-1 bg-slate-900 flex items-center justify-center text-white">
     <div className="text-center">
       <Settings size={64} className="mx-auto mb-4 text-slate-600" />
       <h1 className="text-3xl font-bold">Paramètres</h1>
       <p className="text-slate-400 mt-2">Mode Contraste Élevé: Activé</p>
       <p className="text-slate-400">Taille de police: Grande</p>
       <p className="text-slate-400 mt-8 text-sm">Version 1.0.4 (Care TV OS)</p>
     </div>
  </div>
);

const TVInterface: React.FC<TVInterfaceProps> = ({ state }) => {
  switch (state.viewMode) {
    case ViewMode.TV: return <LiveTVView state={state} />;
    case ViewMode.MESSAGES: return <MessagesView state={state} />;
    case ViewMode.PHOTOS: return <PhotosView state={state} />;
    case ViewMode.SETTINGS: return <SettingsView />;
    case ViewMode.HOME:
    default:
      return <HomeView state={state} />;
  }
};

export default TVInterface;