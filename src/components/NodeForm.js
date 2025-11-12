import React, { useState } from 'react';

export default function NodeForm({ addNode }) {
  const [label, setLabel] = useState('');
  const [type, setType] = useState('default');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (label) {
      addNode({ label, type });
      setLabel('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #eee', padding: '15px', borderRadius: '5px' }}>
      <div style={{ marginBottom: '10px' }}>
        <label>Label: </label>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g., New Process Step"
          style={{ width: '100%', padding: '5px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <label>Type: </label>
        <select 
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ width: '100%', padding: '5px', boxSizing: 'border-box' }}
        >
          <option value="default">Default</option>
          <option value="input">Input</option>
          <option value="output">Output</option>
        </select>
      </div>
      <button 
        type="submit"
        style={{ width: '100%', padding: '8px', background: '#46a171', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
      >
        Add Node
      </button>
    </form>
  );
}