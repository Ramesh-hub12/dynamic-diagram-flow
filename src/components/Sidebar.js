import React from 'react';
import NodeForm from './NodeForm';
import EdgeForm from './EdgeForm';

export default function Sidebar({ nodes, edges, addNode, removeElement }) {
  
  return (
    <div>
      <h3>Diagram Controls</h3>
      <hr />
      <h4>Add New Node</h4>
      <NodeForm addNode={addNode} />

      <h4>Add New Edge (Connect Nodes)</h4>
      <p style={{fontSize: '0.9em', color: '#666'}}>
        Note: The easiest way to create an edge is to drag a connection
        from a handle on an existing node in the main diagram view.
      </p>
      <EdgeForm nodes={nodes} edges={edges} removeElement={removeElement} />
      <hr />
      <h4>Existing Nodes ({nodes.length})</h4>
      <ul style={{ maxHeight: '150px', overflowY: 'auto', paddingLeft: '20px' }}>
        {nodes.map((node) => (
          <li key={node.id} style={{ marginBottom: '5px' }}>
            {node.data.label} (ID: {node.id})
            <button 
              onClick={() => removeElement(node.id, 'node')}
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