import React from 'react';
import ReactFlow, { 
  Controls, 
  Background, 
  useNodesState, 
  useEdgesState, 
  addEdge, 
  applyNodeChanges, 
  applyEdgeChanges 
} from 'reactflow';
import 'reactflow/dist/style.css'; 

export default function Diagram({ initialNodes, initialEdges, setDiagramState }) {
  const [nodes, setNodes] = useNodesState(initialNodes);
  const [edges, setEdges] = useEdgesState(initialEdges);

  const onNodesChange = (changes) => {
    setNodes((nds) => {
      const newNodes = applyNodeChanges(changes, nds);

      setDiagramState(newNodes, edges); 
      return newNodes;
    });
  };

  const onEdgesChange = (changes) => {
    setEdges((eds) => {
      const newEdges = applyEdgeChanges(changes, eds);
      setDiagramState(nodes, newEdges);
      return newEdges;
    });
  };

  const onConnect = (params) => {
    setEdges((eds) => {
      const newEdges = addEdge(params, eds);
      setDiagramState(nodes, newEdges);
      return newEdges;
    });
  };

  return (
    <div style={{ width: '100%', height: '700px', border: '1px solid #ddd' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView 
      >
        <Controls />
        <Background variant="dots" gap={12} size={1} />
      </ReactFlow>
    </div>
  );
}