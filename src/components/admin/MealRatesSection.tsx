import { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { DollarSign, Save, Edit2 } from 'lucide-react';

export default function MealRatesSection() {
  const { mealRates, updateMealRates } = useData();
  const [editMode, setEditMode] = useState(false);
  const [rates, setRates] = useState(mealRates);

  const handleSave = () => {
    updateMealRates(rates);
    setEditMode(false);
  };

  const handleCancel = () => {
    setRates(mealRates);
    setEditMode(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">Meal Deduction Rates</h2>
        {!editMode ? (
          <button
            onClick={() => setEditMode(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Edit2 className="size-4" />
            Edit Rates
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
            >
              <Save className="size-4" />
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-blue-900 mb-2">
          ℹ️ These rates determine how much will be deducted from a user's monthly bill when a mess-off request is approved.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border-2 border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="size-6 text-orange-600" />
            <h3 className="text-gray-900">Breakfast Rate</h3>
          </div>
          {editMode ? (
            <div className="flex items-center gap-2">
              <span className="text-gray-700">₹</span>
              <input
                type="number"
                value={rates.breakfast}
                onChange={(e) => setRates({ ...rates, breakfast: Number(e.target.value) })}
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          ) : (
            <p className="text-gray-900">₹{mealRates.breakfast}</p>
          )}
        </div>

        <div className="p-6 bg-white border-2 border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="size-6 text-green-600" />
            <h3 className="text-gray-900">Lunch Rate</h3>
          </div>
          {editMode ? (
            <div className="flex items-center gap-2">
              <span className="text-gray-700">₹</span>
              <input
                type="number"
                value={rates.lunch}
                onChange={(e) => setRates({ ...rates, lunch: Number(e.target.value) })}
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          ) : (
            <p className="text-gray-900">₹{mealRates.lunch}</p>
          )}
        </div>

        <div className="p-6 bg-white border-2 border-gray-200 rounded-lg">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="size-6 text-indigo-600" />
            <h3 className="text-gray-900">Dinner Rate</h3>
          </div>
          {editMode ? (
            <div className="flex items-center gap-2">
              <span className="text-gray-700">₹</span>
              <input
                type="number"
                value={rates.dinner}
                onChange={(e) => setRates({ ...rates, dinner: Number(e.target.value) })}
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
          ) : (
            <p className="text-gray-900">₹{mealRates.dinner}</p>
          )}
        </div>
      </div>
    </div>
  );
}
