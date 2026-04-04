import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F9FAFB]">
      {/* Top Header */}
      <Header />
      
      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar innerHeight="h-full" />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-10">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
