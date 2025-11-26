import { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Edit2, Save, X } from 'lucide-react';

export default function MenuManagementSection() {
  const { menu, updateMenu } = useData();
  const [editMode, setEditMode] = useState(false);
  const [editedMenu, setEditedMenu] = useState(menu);

  const handleSave = () => {
    updateMenu(editedMenu);
    setEditMode(false);
  };

  const handleCancel = () => {
    setEditedMenu(menu);
    setEditMode(false);
  };

  const handleChange = (index: number, field: keyof typeof menu[0], value: string) => {
    const updated = [...editedMenu];
    updated[index] = { ...updated[index], [field]: value };
    setEditedMenu(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">Weekly Menu Management</h2>
        {!editMode ? (
          <button
            onClick={() => setEditMode(true)}
            className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            <Edit2 className="size-4" />
            Edit Menu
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
              className="flex items-center gap-2 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              <X className="size-4" />
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Day</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Breakfast</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Lunch</th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">Dinner</th>
            </tr>
          </thead>
          <tbody>
            {editedMenu.map((item, index) => (
              <tr key={item.day} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                  {item.day}
                </td>
                <td className="px-4 py-3 border-b border-gray-200">
                  {editMode ? (
                    <input
                      type="text"
                      value={item.breakfast}
                      onChange={(e) => handleChange(index, 'breakfast', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  ) : (
                    <span className="text-gray-700">{item.breakfast}</span>
                  )}
                </td>
                <td className="px-4 py-3 border-b border-gray-200">
                  {editMode ? (
                    <input
                      type="text"
                      value={item.lunch}
                      onChange={(e) => handleChange(index, 'lunch', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  ) : (
                    <span className="text-gray-700">{item.lunch}</span>
                  )}
                </td>
                <td className="px-4 py-3 border-b border-gray-200">
                  {editMode ? (
                    <input
                      type="text"
                      value={item.dinner}
                      onChange={(e) => handleChange(index, 'dinner', e.target.value)}
                      className="w-full px-2 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  ) : (
                    <span className="text-gray-700">{item.dinner}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
