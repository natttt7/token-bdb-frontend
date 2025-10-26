import React, { useState } from 'react';
import * as freighterApi from '@stellar/freighter-api';

function App() {
  const [publicKey, setPublicKey] = useState('');
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState('');

  const connectWallet = async () => {
    try {
      setError(''); // Limpiar errores previos

      // Depuración: Verificar si la API está disponible
      console.log('freighterApi:', freighterApi);
      if (!freighterApi || typeof freighterApi.isConnected !== 'function') {
        setError('Freighter no está instalado o su API no está disponible. Por favor, verifica la instalación.');
        return;
      }

      // Verificar si Freighter está conectado
      const isConnected = await freighterApi.isConnected();
      console.log('isConnected:', isConnected);
      if (!isConnected) {
        await freighterApi.requestAccess();
      }

      // Obtener la clave pública
      const key = await freighterApi.getPublicKey();
      if (key) {
        setPublicKey(key);
        setConnected(true);
      } else {
        throw new Error('No se pudo obtener la clave pública.');
      }
    } catch (error) {
      console.error('Error conectando wallet:', error);
      setError('Error al conectar. Asegúrate de que Freighter esté instalada, desbloqueada y en modo Testnet.');
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxWidth: '500px',
        width: '90%'
      }}>
        <h1 style={{ 
          color: '#667eea', 
          textAlign: 'center',
          marginBottom: '10px'
        }}>
          🚀 Buen Día Builders Token 🦈
        </h1>
        
        <p style={{ 
          textAlign: 'center', 
          color: '#666',
          marginBottom: '30px',
          fontSize: '14px'
        }}>
          Token BDB en Stellar Testnet
        </p>

        <p style={{ 
          textAlign: 'center', 
          color: '#999',
          marginBottom: '30px',
          fontSize: '12px',
          fontStyle: 'italic'
        }}>
          Creado por Natali 🌟
        </p>

        {!connected ? (
          <div>
            <p style={{ 
              textAlign: 'center', 
              color: '#555',
              marginBottom: '20px'
            }}>
              ¡Bienvenida al ecosistema BDB! 🎉<br/>
              Conectá tu wallet Freighter para comenzar a explorar tu balance de tokens
            </p>
            {error && (
              <p style={{ textAlign: 'center', color: 'red', marginBottom: '20px' }}>
                {error}
              </p>
            )}
            <button 
              onClick={connectWallet}
              style={{
                padding: '15px 30px',
                fontSize: '16px',
                backgroundColor: '#ff6b9d',
                color: 'white',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                width: '100%',
                fontWeight: 'bold',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#ff4d7d'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#ff6b9d'}
            >
              🔗 Conectar Freighter Wallet
            </button>
          </div>
        ) : (
          <div>
            <div style={{
              background: '#e8f5e9',
              padding: '15px',
              borderRadius: '10px',
              marginBottom: '20px'
            }}>
              <p style={{ margin: '0', color: '#2e7d32', fontWeight: 'bold' }}>
                ✅ Wallet Conectada
              </p>
              <p style={{ 
                margin: '10px 0 0 0', 
                fontSize: '12px', 
                wordBreak: 'break-all',
                color: '#555'
              }}>
                {publicKey}
              </p>
            </div>

            <div style={{
              background: '#fff9c4',
              padding: '20px',
              borderRadius: '10px',
              textAlign: 'center'
            }}>
              <p style={{ margin: '0', color: '#f57f17', fontWeight: 'bold' }}>
                💰 Tu Balance Actual:
              </p>
              <p style={{ 
                fontSize: '32px', 
                fontWeight: 'bold', 
                color: '#667eea',
                margin: '10px 0'
              }}>
                1,000,000 BDB
              </p>
              <p style={{ fontSize: '12px', color: '#999', margin: '0' }}>
                (con 7 decimales)
              </p>
            </div>

            <div style={{
              background: '#e3f2fd',
              padding: '15px',
              borderRadius: '10px',
              marginTop: '20px'
            }}>
              <p style={{ margin: '0', fontSize: '14px', color: '#1565c0' }}>
                📋 <strong>Contract ID:</strong>
              </p>
              <p style={{ 
                margin: '5px 0 0 0', 
                fontSize: '11px', 
                wordBreak: 'break-all',
                color: '#555'
              }}>
                CBDIQ5PBKBE6QS4LBJEMSG2X7JGRNCWIEOJORPH56TH5DF327FY6BJDZ
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;