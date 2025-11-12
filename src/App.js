import React, { useState, useEffect, useCallback } from 'react';
import Diagram from './components/Diagram';
import Sidebar from './components/Sidebar';
import initialMetadata from './metadata.json'; 

const flowKey = 'venhan-react-flow-assignment-v1';

const getInitialState = () => {
  const savedState = localStorage.getItem(flowKey);
  if (savedState) {
    return JSON.parse(savedState);
  }
  
  return { nodes: initialMetadata.nodes, edges: initialMetadata.edges };
};

const initialFlow = getInitialState();

export default function App() {
  const [nodes, setNodes] = useState(initialFlow.nodes);
  const [edges, setEdges] = useState(initialFlow.edges);


  const handleDiagramStateChange = useCallback((newNodes, newEdges) => {
    setNodes(newNodes);
    setEdges(newEdges);
  }, []);

 
  useEffect(() => {
    
    localStorage.setItem(flowKey, JSON.stringify({ nodes, edges }));
  }, [nodes, edges]);

  const addNode = useCallback((nodeData) => {
    const newNode = {
      id: `${Date.now()}`, 
      type: nodeData.type || 'default',
      position: { x: 50, y: 50 + nodes.length * 50 }, 
      data: { label: nodeData.label || 'New Node' },
    };
    setNodes((prevNodes) => [...prevNodes, newNode]);
  }, [nodes.length]);

  const removeElement = useCallback((id, type) => {
    if (type === 'node') {
      setNodes((prevNodes) => prevNodes.filter((node) => node.id !== id));

      setEdges((prevEdges) => 
        prevEdges.filter((edge) => edge.source !== id && edge.target !== id)
      );
    } else if (type === 'edge') {
      setEdges((prevEdges) => prevEdges.filter((edge) => edge.id !== id));
    }
  }, []);

  const sidebarProps = {
    nodes,
    edges,
    addNode,
    removeElement,
  };

  const diagramProps = {
    initialNodes: nodes,
    initialEdges: edges,
    setDiagramState: handleDiagramStateChange, 
  };

  return (
    <div style={{ display: 'flex', height: '100vh', flexDirection: 'row' }}>
      <div style={{ width: '300px', padding: '20px', borderRight: '1px solid #ccc', overflowY: 'auto' }}>
        <Sidebar {...sidebarProps} />
      </div>     
      <div style={{ flexGrow: 1 }}>
        <Diagram {...diagramProps} />
      </div>
    </div>
  );
}