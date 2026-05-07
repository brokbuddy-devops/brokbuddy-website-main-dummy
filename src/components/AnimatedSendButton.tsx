
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface AnimatedSendButtonProps {
  status: 'idle' | 'submitting' | 'success' | 'finished';
}

const ButtonText = ({ text }: { text: string }) => (
  <p className="flex items-center justify-center">
    {text.split('').map((char, index) => (
      <span key={index} style={{ '--i': index } as React.CSSProperties} className={char === ' ' ? 'mx-1' : ''}>
        {char}
      </span>
    ))}
  </p>
);

export function AnimatedSendButton({ status }: AnimatedSendButtonProps) {
  const isIdle = status === 'idle';
  const isSubmitting = status === 'submitting';
  const isSuccess = status === 'success' || status === 'finished';

  return (
    <div className="button-wrapper">
      <style>{`
        .button-wrapper {
          --primary: #1f5b9b;
          --neutral-1: #0f1d37;
          --neutral-2: #173057;
          --radius: 16px;
        }

        .button {
          cursor: pointer;
          border-radius: var(--radius);
          text-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
          border: none;
          box-shadow: 0 1px 1px rgba(255, 255, 255, 0.1), 0 12px 24px rgba(0, 0, 0, 0.3), 0 4px 8px rgba(0, 0, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          min-width: 220px;
          padding: 22px;
          height: 72px;
          font-family: "Poppins", system-ui, sans-serif;
          font-style: normal;
          font-size: 19px;
          font-weight: 600;
          color: white;
          letter-spacing: -0.2px;
          width: 100%;
        }

        .button:hover:not(:disabled) {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 2px 2px rgba(255, 255, 255, 0.1), 0 18px 32px rgba(0, 0, 0, 0.3), 0 8px 12px rgba(0, 0, 0, 0.2);
        }

        .button:active:not(:disabled) {
          transform: scale(1);
          box-shadow: 0 0 1px 2px rgba(255, 255, 255, 0.1), 0 10px 3px -3px rgba(0, 0, 0, 0.2);
        }

        .button:after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: var(--radius);
          border: 2.5px solid transparent;
          background: linear-gradient(var(--neutral-1), var(--neutral-2)) padding-box, linear-gradient(to bottom, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.45)) border-box;
          z-index: 0;
          transition: all 0.4s ease;
        }

        .button:hover:not(:disabled)::after {
          transform: scale(1.05, 1.1);
          box-shadow: inset 0 -1px 3px 0 rgba(255, 255, 255, 0.2);
        }

        .button::before {
          content: "";
          inset: 7px 6px 6px 6px;
          position: absolute;
          background: linear-gradient(to top, var(--neutral-1), var(--neutral-2));
          border-radius: 30px;
          filter: blur(0.5px);
          z-index: 2;
        }

        .state {
          padding-left: 29px;
          z-index: 2;
          display: flex;
          position: relative;
        }
        
        .state .icon {
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          margin: auto;
          transform: scale(1.25);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .state .icon svg {
          overflow: visible;
        }

        /* Outline */
        .outline {
          position: absolute;
          border-radius: inherit;
          overflow: hidden;
          z-index: 1;
          opacity: 0;
          transition: opacity 0.4s ease;
          inset: -2px -3.5px;
        }

        .outline::before {
          content: "";
          position: absolute;
          inset: -100%;
          background: conic-gradient(from 180deg, transparent 60%, var(--primary) 85%, transparent 100%);
          animation: spin 2.5s linear infinite;
          animation-play-state: paused;
          opacity: 0.7;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .button:hover:not(:disabled) .outline { opacity: 1; }
        .button:hover:not(:disabled) .outline::before { animation-play-state: running; }

        /* Letters */
        .state p span {
          display: block;
          opacity: 0;
          animation: slideDown 0.8s ease forwards calc(var(--i) * 0.03s);
        }

        .button:hover:not(:disabled) p span {
          opacity: 1;
          animation: wave 0.5s ease forwards calc(var(--i) * 0.02s);
        }

        .button.submitting .state--default p span,
        .button.success .state--default p span {
          opacity: 1;
          animation: disappear 0.6s ease forwards calc(var(--i) * 0.03s);
        }

        @keyframes wave {
          30% { opacity: 1; transform: translateY(4px); }
          50% { opacity: 1; transform: translateY(-4px); color: var(--primary); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideDown {
          0% { opacity: 0; transform: translateY(-20px) translateX(5px) rotate(-90deg); color: var(--primary); filter: blur(5px); }
          30% { opacity: 1; transform: translateY(4px) rotate(0); filter: blur(0); }
          50% { opacity: 1; transform: translateY(-3px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes disappear {
          to { opacity: 0; transform: translateX(5px) translateY(20px); color: var(--primary); filter: blur(5px); }
        }

        /* Plane */
        .state--default .icon svg { animation: land 0.6s ease forwards; }
        .button:hover:not(:disabled) .state--default .icon { transform: rotate(45deg) scale(1.25); }

        .button.submitting .state--default svg,
        .button.success .state--default svg { 
          animation: takeOff 0.8s linear forwards;
        }

        .button.submitting .state--default .icon,
        .button.success .state--default .icon { 
          transform: rotate(0) scale(1.25);
        }

        @keyframes takeOff {
          60% { opacity: 1; transform: translateX(80px) rotate(45deg) scale(2.2); }
          100% { opacity: 0; transform: translateX(180px) rotate(45deg) scale(0); }
        }

        @keyframes land {
          from { transform: translateX(-60px) translateY(30px) rotate(-50deg) scale(2); opacity: 0; filter: blur(3px); }
          to { transform: translateX(0) translateY(0) rotate(0); opacity: 1; filter: blur(0); }
        }
        
        /* Contrail */
        .state--default .icon:before {
          content: "";
          position: absolute;
          top: 50%;
          height: 2px;
          width: 0;
          left: -5px;
          background: linear-gradient(to right, transparent, rgba(0, 0, 0, 0.5));
        }

        .button.submitting .state--default .icon:before,
        .button.success .state--default .icon:before {
          animation: contrail 0.8s linear forwards;
        }
        
        @keyframes contrail {
          8% { width: 15px; }
          60% { opacity: 0.7; width: 80px; }
          100% { opacity: 0; width: 160px; }
        }
        
        /* State Visibility */
        .state--loading, .state--sent { display: none; }
        .button.submitting .state--loading { display: flex; position: absolute; inset: 0; align-items: center; justify-content: center; z-index: 10; }
        .button.submitting .state--default { opacity: 0; transition: opacity 0.3s; }
        .button.success .state--sent { display: flex; }
        .button.success .state--default { display: none; }

        .button.success .state--sent span {
          opacity: 0;
          animation: slideDown 0.8s ease forwards calc(var(--i) * 0.2s);
        }

        .button.success .state--sent .icon svg {
          opacity: 0;
          animation: appear 1.2s ease forwards 0.8s;
        }
        
        @keyframes appear {
          0% { opacity: 0; transform: scale(4) rotate(-40deg); color: var(--primary); filter: blur(4px); }
          30% { opacity: 1; transform: scale(0.6); filter: blur(1px); }
          50% { opacity: 1; transform: scale(1.2); filter: blur(0); }
          100% { opacity: 1; transform: scale(1); }
        }
      `}</style>
      <button 
        type="submit"
        className={cn('button', { 'submitting': isSubmitting, 'success': isSuccess })} 
        disabled={!isIdle}
      >
        <div className="outline" />
        
        {/* Default State */}
        <div className="state state--default">
          <div className="icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" height="1.2em" width="1.2em">
              <g style={{filter: 'url(#shadow)'}}>
                <path fill="currentColor" d="M14.2199 21.63C13.0399 21.63 11.3699 20.8 10.0499 16.83L9.32988 14.67L7.16988 13.95C3.20988 12.63 2.37988 10.96 2.37988 9.78001C2.37988 8.61001 3.20988 6.93001 7.16988 5.60001L15.6599 2.77001C17.7799 2.06001 19.5499 2.27001 20.6399 3.35001C21.7299 4.43001 21.9399 6.21001 21.2299 8.33001L18.3999 16.82C17.0699 20.8 15.3999 21.63 14.2199 21.63ZM7.63988 7.03001C4.85988 7.96001 3.86988 9.06001 3.86988 9.78001C3.86988 10.5 4.85988 11.6 7.63988 12.52L10.1599 13.36C10.3799 13.43 10.5599 13.61 10.6299 13.83L11.4699 16.35C12.3899 19.13 13.4999 20.12 14.2199 20.12C14.9399 20.12 16.0399 19.13 16.9699 16.35L19.7999 7.86001C20.3099 6.32001 20.2199 5.06001 19.5699 4.41001C18.9199 3.76001 17.6599 3.68001 16.1299 4.19001L7.63988 7.03001Z" />
                <path fill="currentColor" d="M10.11 14.4C9.92005 14.4 9.73005 14.33 9.58005 14.18C9.29005 13.89 9.29005 13.41 9.58005 13.12L13.16 9.53C13.45 9.24 13.93 9.24 14.22 9.53C14.51 9.82 14.51 10.3 14.22 10.59L10.64 14.18C10.5 14.33 10.3 14.4 10.11 14.4Z" />
              </g>
              <defs>
                <filter id="shadow">
                  <feDropShadow floodOpacity="0.6" stdDeviation="0.8" dy={1} dx={0} />
                </filter>
              </defs>
            </svg>
          </div>
          <ButtonText text="Send Message" />
        </div>

        {/* Loading State */}
        <div className="state state--loading">
            <Loader2 className="h-6 w-6 text-white" />
        </div>

        {/* Sent State */}
        <div className="state state--sent">
          <div className="icon">
             <svg stroke="currentColor" strokeWidth="0.5px" width="1.2em" height="1.2em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g style={{filter: 'url(#shadow)'}}>
                <path d="M12 22.75C6.07 22.75 1.25 17.93 1.25 12C1.25 6.07 6.07 1.25 12 1.25C17.93 1.25 22.75 6.07 22.75 12C22.75 17.93 17.93 22.75 12 22.75ZM12 2.75C6.9 2.75 2.75 6.9 2.75 12C2.75 17.1 6.9 21.25 12 21.25C17.1 21.25 21.25 17.1 21.25 12C21.25 6.9 17.1 2.75 12 2.75Z" fill="currentColor" />
                <path d="M10.5795 15.5801C10.3795 15.5801 10.1895 15.5001 10.0495 15.3601L7.21945 12.5301C6.92945 12.2401 6.92945 11.7601 7.21945 11.4701C7.50945 11.1801 7.98945 11.1801 8.27945 11.4701L10.5795 13.7701L15.7195 8.6301C16.0095 8.3401 16.4895 8.3401 16.7795 8.6301C17.0695 8.9201 17.0695 9.4001 16.7795 9.6901L11.1095 15.3601C10.9695 15.5001 10.7795 15.5801 10.5795 15.5801Z" fill="currentColor" />
              </g>
            </svg>
          </div>
          <ButtonText text="Sent!" />
        </div>
      </button>
    </div>
  );
}

    
