import React, { useEffect, useState } from "react";
import axios from "axios";

// Pour le graphique, on peut utiliser 'recharts' (npm install recharts)
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const StatistiquesLeads = () => {
  const [stats, setStats] = useState({
    total: 0,
    parStatut: {
      nouveau: 0,
      contacté: 0,
      converti: 0,
      abandonné: 0,
    },
  });

  useEffect(() => {
    axios.get("http://localhost:5000/api/leads")
      .then(res => {
        const leads = res.data;
        const counts = {
          nouveau: 0,
          contacté: 0,
          converti: 0,
          abandonné: 0,
        };
        leads.forEach(lead => {
          if (counts.hasOwnProperty(lead.statut)) {
            counts[lead.statut]++;
          }
        });
        setStats({
          total: leads.length,
          parStatut: counts,
        });
      })
      .catch(err => console.error("Erreur chargement leads", err));
  }, []);

  const dataPie = Object.entries(stats.parStatut).map(([key, value], index) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    value,
    color: COLORS[index],
  }));

  return (
    <div style={{ maxWidth: 600, margin: "auto", textAlign: "center" }}>
      <h2>📊 Statistiques des Leads</h2>
      <p><strong>Total des leads :</strong> {stats.total}</p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {Object.entries(stats.parStatut).map(([statut, count]) => (
          <li key={statut} style={{ margin: "5px 0" }}>
            {statut.charAt(0).toUpperCase() + statut.slice(1)} : <strong>{count}</strong>
          </li>
        ))}
      </ul>

      <PieChart width={400} height={300}>
        <Pie
          data={dataPie}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {dataPie.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default StatistiquesLeads;