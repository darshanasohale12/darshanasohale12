import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Box, Button, Text } from '@mantine/core';

interface SimpleModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const SimpleModal: React.FC<SimpleModalProps> = ({ isOpen, onClose, title, children }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) {
    const div = document.createElement('div');
    div.id = 'modal-root';
    document.body.appendChild(div);
  }

  const modalContent = (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          width: '80%',
          maxWidth: '600px',
          maxHeight: '80vh',
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <Box mb={20} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text
            fw={700}
            style={{
              color: '#003366',
              background: 'linear-gradient(to right, #e6f2ff, #f0f8ff)',
              padding: '8px 12px',
              borderRadius: '5px',
              fontSize: '1.1rem',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
            }}
          >
            {title}
          </Text>
          <Button variant="subtle" onClick={onClose}>✕</Button>
        </Box>
        {children}
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
};

export default SimpleModal;