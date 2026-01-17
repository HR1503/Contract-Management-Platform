import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { contractApi } from '../api';
import { Contract, ContractStatus } from '../types';

export default function ContractList() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'pending' | 'signed'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContracts();
  }, [filter]);

  const loadContracts = async () => {
    try {
      let status: ContractStatus | undefined;
      
      if (filter === 'pending') {
        const [created, approved] = await Promise.all([
          contractApi.getAll(ContractStatus.CREATED),
          contractApi.getAll(ContractStatus.APPROVED)
        ]);
        setContracts([...created.data, ...approved.data]);
        setLoading(false);
        return;
      } else if (filter === 'signed') {
        const [signed, locked] = await Promise.all([
          contractApi.getAll(ContractStatus.SIGNED),
          contractApi.getAll(ContractStatus.LOCKED)
        ]);
        setContracts([...signed.data, ...locked.data]);
        setLoading(false);
        return;
      } else if (filter === 'active') {
        const [created, approved, sent] = await Promise.all([
          contractApi.getAll(ContractStatus.CREATED),
          contractApi.getAll(ContractStatus.APPROVED),
          contractApi.getAll(ContractStatus.SENT)
        ]);
        setContracts([...created.data, ...approved.data, ...sent.data]);
        setLoading(false);
        return;
      }
      
      const response = await contractApi.getAll(status);
      setContracts(response.data);
    } catch (error) {
      console.error('Failed to load contracts:', error);
    } finally {
      setLoading(false);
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

  return (
    <div className="px-4 sm:px-0">
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-3xl font-bold text-gray-900">Contracts</h1>
          <p className="mt-2 text-sm text-gray-700">
            Manage all contracts and their lifecycle
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <Link
            to="/contracts/create"
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700"
          >
            Create Contract
          </Link>
        </div>
      </div>

      <div className="mt-6 flex space-x-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 text-sm font-medium rounded-md ${
            filter === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-4 py-2 text-sm font-medium rounded-md ${
            filter === 'active' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 text-sm font-medium rounded-md ${
            filter === 'pending' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter('signed')}
          className={`px-4 py-2 text-sm font-medium rounded-md ${
            filter === 'signed' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-300'
          }`}
        >
          Signed
        </button>
      </div>

      <div className="mt-8 flex flex-col">
        <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
              <table className="min-w-full divide-y divide-gray-300">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Contract Name</th>
                    <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Blueprint</th>
                    <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                    <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Created</th>
                    <th className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {contracts.map((contract) => (
                    <tr key={contract.id}>
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-gray-900">
                        {contract.name}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {contract.blueprintName}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm">
                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${getStatusColor(contract.status)}`}>
                          {contract.status}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                        {new Date(contract.createdAt).toLocaleDateString()}
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                        <Link
                          to={`/contracts/${contract.id}`}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {contracts.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No contracts found. Create your first contract to get started.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
