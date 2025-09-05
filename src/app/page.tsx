'use client';
import { useState } from 'react';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDoor = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#1a1a1a',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div 
        onClick={toggleDoor}
        style={{
          position: 'relative',
          width: '200px',
          height: '300px',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}
      >
        {/* Door Frame */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundColor: '#8B4513',
          border: '8px solid #654321',
          borderRadius: '10px',
          boxShadow: isOpen ? '0 0 30px rgba(255, 255, 0, 0.8)' : '0 4px 8px rgba(0,0,0,0.3)'
        }}>
          {/* Door */}
          <div style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#A0522D',
            borderRadius: '5px',
            transform: isOpen ? 'rotateY(-70deg)' : 'rotateY(0deg)',
            transformOrigin: 'left center',
            transition: 'transform 0.6s ease-in-out',
            transformStyle: 'preserve-3d',
            position: 'relative',
            border: '2px solid #8B4513'
          }}>
            {/* Door Handle */}
            <div style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '12px',
              height: '12px',
              backgroundColor: '#FFD700',
              borderRadius: '50%',
              boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }} />
            
            {/* Door Panels */}
            <div style={{
              position: 'absolute',
              top: '20px',
              left: '15px',
              right: '15px',
              height: '60px',
              border: '2px solid #8B4513',
              borderRadius: '5px'
            }} />
            <div style={{
              position: 'absolute',
              bottom: '20px',
              left: '15px',
              right: '15px',
              height: '60px',
              border: '2px solid #8B4513',
              borderRadius: '5px'
            }} />
          </div>
        </div>
        
        {/* Light Beam */}
        {isOpen && (
          <div style={{
            position: 'absolute',
            left: '100%',
            top: '0',
            width: '300px',
            height: '100%',
            background: 'linear-gradient(90deg, rgba(255,255,0,0.6) 0%, rgba(255,255,0,0.3) 50%, rgba(255,255,0,0) 100%)',
            borderRadius: '0 50px 50px 0',
            animation: 'lightBeam 0.6s ease-out',
            pointerEvents: 'none'
          }} />
        )}
        
        {/* Click instruction */}
        <div style={{
          position: 'absolute',
          bottom: '-50px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: '#fff',
          fontSize: '14px',
          opacity: 0.7
        }}>
          Click to {isOpen ? 'close' : 'open'} door
        </div>
      </div>
      
      <style jsx>{`
        @keyframes lightBeam {
          0% {
            opacity: 0;
            width: 0px;
          }
          100% {
            opacity: 1;
            width: 300px;
          }
        }
      `}</style>
    </div>
  );
}
