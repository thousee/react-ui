import React, { useState } from 'react';
import MainLayout from './components/layout/MainLayout';
import KBGrid from './components/features/KBGrid';
import CreateModal from './components/features/CreateModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <MainLayout>
      <KBGrid onCreateClick={() => setIsModalOpen(true)} />
      <CreateModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </MainLayout>
  );
}

export default App;
