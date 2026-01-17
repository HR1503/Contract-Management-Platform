import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { blueprintApi, contractApi } from '../api';
import { Blueprint, FieldType } from '../types';

export default function CreateContract() {
  const navigate = useNavigate();
  const [blueprints, setBlueprints] = useState<Blueprint[]>([]);
  const [selectedBlueprint, setSelectedBlueprint] = useState<Blueprint | null>(null);
  const [name, setName] = useState('');
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});

  useEffect(() => {
    loadBlueprints();
  }, []);

  const loadBlueprints = async () => {
    try {
      const response = await blueprintApi.getAll();
      setBlueprints(response.data);
    } catch (error) {
      console.error('Failed to load blueprints:', error);
    }
  };

  const handleBlueprintChange = async (blueprintId: string) => {
    const blueprint = blueprints.find(b => b.id === blueprintId);
    setSelectedBlueprint(blueprint || null);
    setFieldValues({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedBlueprint) return;

    const fieldValuesArray = selectedBlueprint.fields.map(field => ({
      blueprintFieldId: field.id!,
      value: fieldValues[field.id!] || ''
    }));

    try {
      await contractApi.create({
        name,
        blueprintId: selectedBlueprint.id,
        fieldValues: fieldValuesArray
      });
      navigate('/contracts');
    } catch (error: any) {
      alert(error.response?.data?.message || 'Failed to create contract');
    }
  };

  const renderFieldInput = (field: any) => {
    const fieldId = field.id!;
    
    switch (field.fieldType) {
      case FieldType.DATE:
        return (
          <input
            type="date"
            value={fieldValues[fieldId] || ''}
            onChange={(e) => setFieldValues({ ...fieldValues, [fieldId]: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
          />
        );
      case FieldType.CHECKBOX:
        return (
          <input
            type="checkbox"
            checked={fieldValues[fieldId] === 'true'}
            onChange={(e) => setFieldValues({ ...fieldValues, [fieldId]: e.target.checked.toString() })}
            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        );
      case FieldType.SIGNATURE:
        return (
          <input
            type="text"
            placeholder="Enter signature"
            value={fieldValues[fieldId] || ''}
            onChange={(e) => setFieldValues({ ...fieldValues, [fieldId]: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
          />
        );
      default:
        return (
          <input
            type="text"
            value={fieldValues[fieldId] || ''}
            onChange={(e) => setFieldValues({ ...fieldValues, [fieldId]: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
          />
        );
    }
  };

  return (
    <div className="px-4 sm:px-0">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Create Contract</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Select Blueprint *
          </label>
          <select
            required
            onChange={(e) => handleBlueprintChange(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
          >
            <option value="">Choose a blueprint...</option>
            {blueprints.map((blueprint) => (
              <option key={blueprint.id} value={blueprint.id}>
                {blueprint.name}
              </option>
            ))}
          </select>
        </div>

        {selectedBlueprint && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Contract Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm px-3 py-2 border"
              />
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Contract Fields</h3>
              <div className="space-y-4">
                {selectedBlueprint.fields.map((field) => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-gray-700">
                      {field.label} ({field.fieldType})
                    </label>
                    {renderFieldInput(field)}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={() => navigate('/contracts')}
            className="inline-flex justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!selectedBlueprint}
            className="inline-flex justify-center rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 disabled:bg-gray-300"
          >
            Create Contract
          </button>
        </div>
      </form>
    </div>
  );
}
