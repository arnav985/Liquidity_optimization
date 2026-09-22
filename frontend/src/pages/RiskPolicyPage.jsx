import React, { useEffect, useState } from 'react';
import TopHeader from '../components/TopHeader';
import DataPanel from '../components/DataPanel';
import ConstraintModal from '../components/ConstraintModal';
import {
  getConstraints,
  createConstraint,
  updateConstraint,
  deleteConstraint,
} from '../services/constraintService';
import { Plus, Edit2, Trash2 } from 'lucide-react';

export default function RiskPolicyPage() {
  const [constraints, setConstraints] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedConstraint, setSelectedConstraint] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchConstraints = async () => {
    try {
      setLoading(true);
      const res = await getConstraints();
      setConstraints(res.constraints || []);
    } catch (err) {
      console.error('Failed to load constraints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConstraints();
  }, []);

  const handleAdd = () => {
    setSelectedConstraint(null);
    setShowModal(true);
  };

  const handleEdit = (item) => {
    setSelectedConstraint(item);
    setShowModal(true);
  };

  const handleDelete = async (code) => {
    if (!window.confirm(`Are you sure you want to delete constraint ${code}?`)) return;
    try {
      await deleteConstraint(code);
      fetchConstraints();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete constraint');
    }
  };

  const handleSave = async (formData, isEditing) => {
    try {
      if (isEditing) {
        await updateConstraint(formData.code, formData);
      } else {
        await createConstraint(formData);
      }
      setShowModal(false);
      fetchConstraints();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save constraint');
    }
  };

  return (
    <div>
      <TopHeader title="Risk & Policy Management" onRefresh={fetchConstraints} />

      <DataPanel
        title="Policy Constraints CRUD"
        subtitle="MongoDB-backed regulatory & risk rules"
        action={
          <button onClick={handleAdd}>
            <Plus size={14} />
            <span>Add Constraint</span>
          </button>
        }
      >
        {showModal && (
          <ConstraintModal
            constraint={selectedConstraint}
            onSave={handleSave}
            onCancel={() => setShowModal(false)}
          />
        )}

        <table style={{ marginTop: '16px' }}>
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Type</th>
              <th>Rule</th>
              <th>Limit</th>
              <th>Severity</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {constraints.map((c) => (
              <tr key={c.code}>
                <td><b>{c.code}</b></td>
                <td>{c.name}</td>
                <td><span className="muted">{c.type}</span></td>
                <td><code>{c.variable} {c.operator}</code></td>
                <td>{c.limit} {c.unit || ''}</td>
                <td>
                  <span
                    className={`pill ${
                      c.severity === 'CRITICAL' || c.severity === 'HIGH'
                        ? 'deficit'
                        : c.severity === 'MEDIUM'
                        ? 'warning'
                        : 'safe'
                    }`}
                  >
                    {c.severity}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="secondary" onClick={() => handleEdit(c)} style={{ padding: '4px 8px' }}>
                      <Edit2 size={12} />
                    </button>
                    <button className="danger" onClick={() => handleDelete(c.code)} style={{ padding: '4px 8px' }}>
                      <Trash2 size={12} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </DataPanel>
    </div>
  );
}
