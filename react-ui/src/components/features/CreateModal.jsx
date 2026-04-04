import React from 'react';
import Drawer from '../ui/Drawer';
import Input from '../ui/Input';
import Textarea from '../ui/Textarea';
import Select from '../ui/Select';
import Button from '../ui/Button';

const CreateModal = ({ isOpen, onClose }) => {
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Knowledge Base"
      subtitle="Best for quick answers from documents, websites and text files."
      footer={
        <div className="flex justify-end pr-2">
          <Button onClick={onClose} className="px-8 shadow-lg shadow-primary/30">
            Create
          </Button>
        </div>
      }
    >
      <div className="space-y-8 mt-2">
        <Input 
          label="Name (Cannot be edited later)" 
          required 
          placeholder="Name" 
        />
        
        <Textarea 
          label="Description" 
          placeholder="Description" 
        />
        
        <Select 
          label="Vector Store" 
          required 
          options={[
            { label: 'Qdrant', value: 'qdrant' },
            { label: 'Pinecone', value: 'pinecone' },
            { label: 'Weaviate', value: 'weaviate' },
          ]}
        />
        
        <Select 
          label="LLM Embedding Model" 
          required 
          options={[
            { label: 'text-embedding-ada-002', value: 'ada-002' },
            { label: 'text-embedding-3-small', value: '3-small' },
            { label: 'text-embedding-3-large', value: '3-large' },
          ]}
        />
      </div>
    </Drawer>
  );
};

export default CreateModal;
