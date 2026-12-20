import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AdminModel = () => {
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/admin/model-performance', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMetrics(res.data);
      } catch (err) {
        setError("Model metrics not found. Did you run the train_mock_model.py script?");
      }
    };
    fetchMetrics();
  }, [token]);

  if (error) return <div className="text-red-600 p-4">{error}</div>;
  if (!metrics) return <div>Loading metrics...</div>;

  const comparisonData = Object.keys(metrics.model_comparison || {}).map(key => ({
    name: key,
    F1: (metrics.model_comparison[key].f1 * 100).toFixed(1),
    AUC: (metrics.model_comparison[key].auc * 100).toFixed(1)
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Model Performance (XGBoost)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-4 rounded shadow text-center">
          <p className="text-gray-500 text-sm">Precision</p>
          <p className="text-2xl font-bold text-blue-600">{(metrics.precision * 100).toFixed(1)}%</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <p className="text-gray-500 text-sm">Recall (Prioritized)</p>
          <p className="text-2xl font-bold text-green-600">{(metrics.recall * 100).toFixed(1)}%</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <p className="text-gray-500 text-sm">F1-Score</p>
          <p className="text-2xl font-bold text-purple-600">{(metrics.f1 * 100).toFixed(1)}%</p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <p className="text-gray-500 text-sm">ROC-AUC</p>
          <p className="text-2xl font-bold text-orange-600">{(metrics.auc * 100).toFixed(1)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Confusion Matrix */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Confusion Matrix (Test Set)</h2>
          <div className="flex justify-center items-center h-64">
            <div className="grid grid-cols-2 gap-1 border border-gray-300 bg-gray-100 p-1">
              <div className="bg-white p-4 text-center">
                <p className="text-xs text-gray-500">True Negative (Legit)</p>
                <p className="text-xl font-bold">{metrics.confusion_matrix[0][0]}</p>
              </div>
              <div className="bg-white p-4 text-center">
                <p className="text-xs text-red-500">False Positive (Alarm)</p>
                <p className="text-xl font-bold text-red-600">{metrics.confusion_matrix[0][1]}</p>
              </div>
              <div className="bg-white p-4 text-center">
                <p className="text-xs text-red-500">False Negative (Missed)</p>
                <p className="text-xl font-bold text-red-600">{metrics.confusion_matrix[1][0]}</p>
              </div>
              <div className="bg-white p-4 text-center">
                <p className="text-xs text-green-500">True Positive (Caught)</p>
                <p className="text-xl font-bold text-green-600">{metrics.confusion_matrix[1][1]}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Model Comparison */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Model Comparison</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[50, 100]} />
                <Tooltip />
                <Legend />
                <Bar dataKey="F1" fill="#8884d8" name="F1-Score (%)" />
                <Bar dataKey="AUC" fill="#82ca9d" name="AUC (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminModel;
