import React from 'react';
import { Power, Menu, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Check, Volume2, Volume1, ArrowLeft } from 'lucide-react';
import { RemoteCommand } from '../types';

interface RemoteControlProps {
  onCommand: (cmd: RemoteCommand) => void;
}

interface ButtonProps {
  cmd: RemoteCommand;
  children: React.ReactNode;
  className?: string;
  label?: string;
  onClick: (cmd: RemoteCommand) => void;
}

const Button: React.FC<ButtonProps> = ({ cmd, children, className, label, onClick }) => (
  <button
    onClick={() => onClick(cmd)}
    className={`active:scale-95 transition-transform flex flex-col items-center justify-center shadow-[0_4px_0_rgb(0,0,0,0.2)] ${className}`}
    aria-label={label || cmd}
  >
    {children}
  </button>
);

const RemoteControl: React.FC<RemoteControlProps> = ({ onCommand }) => {
  return (
    <div className="w-64 bg-gray-200 rounded-[3rem] p-6 shadow-2xl border-4 border-gray-300 flex flex-col gap-6 relative select-none">
      
      {/* Top Section: Power & Home */}
      <div className="flex justify-between px-2">
        <button 
          onClick={() => console.log('Power Toggle - Not Implemented for Sim')} 
          className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white shadow-md active:scale-95"
        >
          <Power size={20} />
        </button>
        <Button cmd="HOME" onClick={onCommand} className="w-12 h-12 bg-blue-600 rounded-full text-white" label="Menu">
          <Menu size={20} />
        </Button>
      </div>

      {/* D-Pad Navigation */}
      <div className="bg-gray-300 rounded-full p-2 w-48 h-48 self-center relative flex items-center justify-center shadow-inner">
        <Button cmd="UP" onClick={onCommand} className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-t-xl hover:bg-gray-50 text-slate-800">
          <ChevronUp size={28} />
        </Button>
        <Button cmd="DOWN" onClick={onCommand} className="absolute bottom-2 left-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-b-xl hover:bg-gray-50 text-slate-800">
          <ChevronDown size={28} />
        </Button>
        <Button cmd="LEFT" onClick={onCommand} className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-l-xl hover:bg-gray-50 text-slate-800">
          <ChevronLeft size={28} />
        </Button>
        <Button cmd="RIGHT" onClick={onCommand} className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-r-xl hover:bg-gray-50 text-slate-800">
          <ChevronRight size={28} />
        </Button>
        
        {/* OK Center Button */}
        <Button cmd="OK" onClick={onCommand} className="w-16 h-16 bg-yellow-400 rounded-full text-slate-900 font-bold text-lg shadow-sm z-10">
          OK
        </Button>
      </div>

      {/* Back Button */}
      <div className="flex justify-center">
         <Button cmd="BACK" onClick={onCommand} className="flex items-center gap-2 px-6 py-3 bg-gray-400 rounded-full text-white font-semibold w-full justify-center" label="Retour">
          <ArrowLeft size={20} />
          <span>RETOUR</span>
        </Button>
      </div>

      {/* Volume & Channel Rockers */}
      <div className="grid grid-cols-2 gap-4 mt-2">
        <div className="bg-gray-300 rounded-3xl p-1 flex flex-col gap-1 items-center">
          <Button cmd="VOL_UP" onClick={onCommand} className="w-full h-12 bg-white rounded-t-2xl text-slate-700">
            <span className="font-bold">+</span>
          </Button>
          <div className="text-xs font-bold text-gray-500 py-1">VOL</div>
          <Button cmd="VOL_DOWN" onClick={onCommand} className="w-full h-12 bg-white rounded-b-2xl text-slate-700">
             <span className="font-bold">-</span>
          </Button>
        </div>
        
        <div className="bg-gray-300 rounded-3xl p-1 flex flex-col gap-1 items-center">
          <Button cmd="CH_UP" onClick={onCommand} className="w-full h-12 bg-white rounded-t-2xl text-slate-700">
            <ChevronUp size={20} />
          </Button>
           <div className="text-xs font-bold text-gray-500 py-1">CH</div>
          <Button cmd="CH_DOWN" onClick={onCommand} className="w-full h-12 bg-white rounded-b-2xl text-slate-700">
            <ChevronDown size={20} />
          </Button>
        </div>
      </div>

      <div className="text-center mt-2">
        <p className="text-gray-400 font-bold tracking-widest text-sm">CARE TV</p>
      </div>

    </div>
  );
};

export default RemoteControl;