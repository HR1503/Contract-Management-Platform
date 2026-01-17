import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { contractApi } from '../api';
import { Contract, ContractStatus } from '../types';

const STATUS_TRANSITIONS: Record<ContractStatus, ContractStatus[]> = {
  CREATED: [ContractStatus.APPROVED, ContractStatus.REVOKED],
  APPROVED: [ContractStatus.SENT, ContractStatus.REVOKED],
  SENT: [ContractStatus.SIGNED, ContractStatus.REVOKED],
  SIGNED: [ContractStatus.LOCKED],
  LOCKED: [],
  REVOKED: [],
};

export default function ContractDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [contract, setContract] = useState<Contract | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) loadContract();
  }, [id]);

  const loadContract = async () => {
    try {
      const response = await contractApi.getById(id!);
      setContract(response.data);
    } catch (error) {
      console.error('Failed to load contract:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: ContractStatus) => {
    if (!contract) return;

    try {
      await contractApi.updateStatus(contract.id, newStatus);
      loadContract();
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to update status');
    }
  };

  const getStatusColor = (status: ContractStatus) => {
    const colors = {
      CREATED: 'bg-gray-100 text-gray-800',
      APPROVED: 'bg-blue-100 text-blue-800',
      SENT: 'bg-yellow-100 text-yellow-800',
      SIGNED: 'bg-green-100 text-green-800',
      LOCKED: 'bg-purple-100 text-purple-800',
      REVOKED: 'bg-red-100 text-red-800',
    };
    return colors[status];
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (!contract) {
    return <div className="text-center py-12">Contract not found</div>;
  }

  const allowedTransitions = STATUS_TRANSITIONS[contract.status];

  return (
    <div className="px-4 sm:px-0">
      <div className="mb-6">
        <button
          onClick={() => navigate('/contracts')}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          ← Back to Contracts
        </button>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
          <h1 className="text-2xl font-bold text-gray-900">{contract.name}</h1>
          <p className="mt-1 text-sm text-gray-500">
            Created on {new Date(contract.createdAt).toLocaleString()}
          </p>
        </div>

        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-gray-500">Blueprint</dt>
              <dd className="mt-1 text-sm text-gray-900">{contract.blueprintName}</dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-gray-500">Current Status</dt>
              <dd className="mt-1">
                <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getStatusColor(contract.status)}`}>
                  {contract.status}
                </span>
              </dd>
            </div>

            <div>
              <dt className="text-sm font-medium text-gray-500">Last Updated</dt>
              <dd className="mt-1 text-sm text-gray-900">
                {new Date(contract.updatedAt).toLocaleString()}
              </dd>
            </div>
          </dl>
        </div>

        <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Contract Fields</h3>
          <div className="space-y-4">
            {contract.fieldValues.map((fieldValue) => (
              <div key={fieldValue.id} className="border-b border-gray-200 pb-4">
                <dt className="text-sm font-medium text-gray-500">
                  {fieldValue.field?.label} ({fieldValue.field?.fieldType})
                </dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {fieldValue.value || <span className="text-gray-400">Not provided</span>}
                </dd>
              </div>
            ))}
          </div>
        </div>

        {allowedTransitions.length > 0 && (
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Available Actions</h3>
            <div className="flex flex-wrap gap-3">
              {allowedTransitions.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
                    status === ContractStatus.REVOKED
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  Change to {status}
                </button>
              ))}
            </div>
          </div>
        )}

        {contract.status === ContractStatus.LOCKED && (
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <div className="rounded-md bg-purple-50 p-4">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-purple-800">Contract Locked</h3>
                  <div className="mt-2 text-sm text-purple-700">
                    <p>This contract is locked and cannot be modified.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {contract.status === ContractStatus.REVOKED && (
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Contract Revoked</h3>
                  <div className="mt-2 text-sm text-red-700">
                    <p>This contract has been revoked and cannot proceed further.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
