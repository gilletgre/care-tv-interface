import React, { useState, useReducer, useEffect } from 'react';
import TVInterface from './components/TVInterface';
import RemoteControl from './components/RemoteControl';
import MobileApp from './components/MobileApp';
import { AppState, ViewMode, RemoteCommand, Message, MessageType } from './types';
import { MOCK_MESSAGES, CHANNELS, MENU_ITEMS } from './constants';

const initialState: AppState = {
  viewMode: ViewMode.HOME,
  messages: [...MOCK_MESSAGES] as Message[],
  currentChannelIndex: 0,
  volume: 50,
  isTVOn: true,
  selectedMenuIndex: 0, // 0 to 3 for Home Menu
};

type Action = 
  | { type: 'REMOTE_CMD'; cmd: RemoteCommand }
  | { type: 'NEW_MESSAGE'; message: Message };

const reducer = (state: AppState, action: Action): AppState => {
  if (action.type === 'NEW_MESSAGE') {
    return {
      ...state,
      messages: [action.message, ...state.messages], // Add new to top
    };
  }

  if (action.type === 'REMOTE_CMD') {
    switch (action.cmd) {
      case 'HOME':
        return { ...state, viewMode: ViewMode.HOME, selectedMenuIndex: 0 };
      
      case 'BACK':
        if (state.viewMode !== ViewMode.HOME) return { ...state, viewMode: ViewMode.HOME, selectedMenuIndex: 0 };
        return state;

      case 'OK':
        if (state.viewMode === ViewMode.HOME) {
          const selected = MENU_ITEMS[state.selectedMenuIndex];
          if (selected.id === 'tv') return { ...state, viewMode: ViewMode.TV };
          if (selected.id === 'messages') return { ...state, viewMode: ViewMode.MESSAGES, selectedMenuIndex: 0 };
          if (selected.id === 'photos') return { ...state, viewMode: ViewMode.PHOTOS, selectedMenuIndex: 0 };
          if (selected.id === 'settings') return { ...state, viewMode: ViewMode.SETTINGS };
        }
        return state;

      case 'RIGHT':
      case 'LEFT':
        if (state.viewMode === ViewMode.HOME) {
          // 2x2 Grid logic for Home
          const direction = action.cmd === 'RIGHT' ? 1 : -1;
          const nextIndex = Math.max(0, Math.min(MENU_ITEMS.length - 1, state.selectedMenuIndex + direction));
           // Simple linear wrap for demo, ideally grid nav logic
          return { ...state, selectedMenuIndex: nextIndex };
        }
        if (state.viewMode === ViewMode.PHOTOS) {
             const photos = state.messages.filter(m => m.type === MessageType.PHOTO);
             const direction = action.cmd === 'RIGHT' ? 1 : -1;
             const nextIndex = Math.max(0, Math.min(photos.length - 1, state.selectedMenuIndex + direction));
             return { ...state, selectedMenuIndex: nextIndex };
        }
        return state;

      case 'UP':
      case 'DOWN':
        if (state.viewMode === ViewMode.HOME) {
           const direction = action.cmd === 'DOWN' ? 2 : -2; // Jump rows
           const nextIndex = Math.max(0, Math.min(MENU_ITEMS.length - 1, state.selectedMenuIndex + direction));
           return { ...state, selectedMenuIndex: nextIndex };
        }
        if (state.viewMode === ViewMode.MESSAGES) {
           const direction = action.cmd === 'DOWN' ? 1 : -1;
           const nextIndex = Math.max(0, Math.min(state.messages.length - 1, state.selectedMenuIndex + direction));
           return { ...state, selectedMenuIndex: nextIndex };
        }
        if (state.viewMode === ViewMode.TV) {
           const direction = action.cmd === 'UP' ? 1 : -1;
           let nextChannel = state.currentChannelIndex + direction;
           if (nextChannel >= CHANNELS.length) nextChannel = 0;
           if (nextChannel < 0) nextChannel = CHANNELS.length - 1;
           return { ...state, currentChannelIndex: nextChannel };
        }
        return state;

      case 'VOL_UP':
        return { ...state, volume: Math.min(100, state.volume + 5) };
      case 'VOL_DOWN':
        return { ...state, volume: Math.max(0, state.volume - 5) };
      case 'CH_UP':
        if (state.viewMode === ViewMode.TV) {
            let next = state.currentChannelIndex + 1;
            if (next >= CHANNELS.length) next = 0;
            return { ...state, currentChannelIndex: next };
        }
        return state;
      case 'CH_DOWN':
          if (state.viewMode === ViewMode.TV) {
            let prev = state.currentChannelIndex - 1;
            if (prev < 0) prev = CHANNELS.length - 1;
            return { ...state, currentChannelIndex: prev };
        }
        return state;
      default:
        return state;
    }
  }
  return state;
};

const App: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleRemoteCommand = (cmd: RemoteCommand) => {
    dispatch({ type: 'REMOTE_CMD', cmd });
  };

  const handleAppMessage = (msgData: Omit<Message, 'id' | 'timestamp' | 'read'>) => {
    const newMessage: Message = {
      ...msgData,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    dispatch({ type: 'NEW_MESSAGE', message: newMessage });
  };

  return (
    <div className="w-full h-full flex bg-gray-900 overflow-hidden">
      
      {/* LEFT: Living Room Environment (TV + Remote) */}
      <div className="flex-[2] flex flex-col relative bg-stone-800 shadow-2xl z-0">
        
        {/* TV Wall Mount Styling */}
        <div className="flex-1 p-8 flex items-center justify-center">
           <div className="aspect-video w-full max-w-5xl bg-black rounded-lg border-[16px] border-gray-900 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative ring-1 ring-gray-700">
             {/* TV Brand Logo */}
             <div className="absolute bottom-2 z-50 left-1/2 -translate-x-1/2 text-gray-600 text-[10px] font-bold tracking-widest opacity-50">CARE TV</div>
             
             {/* Screen Content */}
             <TVInterface state={state} />
             
             {/* Reflection Overlay for Realism */}
             <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-transparent via-transparent to-white/5 pointer-events-none z-40"></div>
           </div>
        </div>

        {/* Remote Control Floating Area */}
        <div className="absolute bottom-10 right-10 z-50 transform hover:scale-105 transition-transform duration-300">
           <RemoteControl onCommand={handleRemoteCommand} />
        </div>

        <div className="absolute bottom-4 left-6 text-stone-500 text-sm">
           <p>Simulation: Chambre 402</p>
        </div>
      </div>

      {/* RIGHT: Family Member Environment (Mobile App) */}
      <div className="flex-1 bg-gray-100 flex items-center justify-center border-l border-gray-700 relative z-10">
        <div className="absolute top-6 text-gray-400 font-bold uppercase tracking-wider text-sm">Famille / Portail</div>
        <MobileApp onSendMessage={handleAppMessage} />
        
        <div className="absolute bottom-8 px-8 text-center text-gray-500 text-xs">
           <p className="mb-2">Le portail familial permet d'envoyer du contenu directement sur la TV du résident.</p>
           <p>Intégration Gemini API pour l'assistance à la rédaction.</p>
        </div>
      </div>

    </div>
  );
};

export default App;
