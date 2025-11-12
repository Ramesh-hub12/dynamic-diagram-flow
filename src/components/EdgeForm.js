import React from 'react';

export default function EdgeForm({ edges, removeElement }) {

  return (
    <div style={{ marginTop: '20px' }}>
      <h4>Existing Edges ({edges.length})</h4>
      <ul style={{ maxHeight: '150px', overflowY: 'auto', paddingLeft: '20px' }}>
        {edges.map((edge) => (
          <li key={edge.id} style={{ marginBottom: '5px', fontSize: '0.9em' }}>
            {edge.source} to {edge.target} (ID: {edge.id})
            <button 
              onClick={() => removeElement(edge.id, 'edge')}
              style={{ marginLeft: '10px', background: '#e56458', color: 'white', border: 'none', padding: '2px 8px', cursor: 'pointer', borderRadius: '4px' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}