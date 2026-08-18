import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";
import api from "../services/skillPathApi";

export default function GraphRoadmap() {
  const { career } = useParams();

  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  useEffect(() => {
    api.get(`/graph-roadmap/${career}`)
      .then((res) => {
        setNodes(res.data.nodes);
        setEdges(res.data.edges);
      })
      .catch(console.log);
  }, [career]);

  return (
    <div
      style={{
        height: "90vh",
        background: "white",
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
      />
    </div>
  );
}