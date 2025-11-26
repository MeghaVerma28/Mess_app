import { useData } from '../../contexts/DataContext';
import { Calendar, Coffee, UtensilsCrossed, Moon } from 'lucide-react';

export default function MenuSection() {
  const { menu } = useData();

  return (
    <div className="space-y-6">
      <h2 className="text-gray-900">Weekly Menu</h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">
                <div className="flex items-center gap-2">
                  <Calendar className="size-5" />
                  Day
                </div>
              </th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">
                <div className="flex items-center gap-2">
                  <Coffee className="size-5" />
                  Breakfast
                </div>
              </th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="size-5" />
                  Lunch
                </div>
              </th>
              <th className="px-4 py-3 text-left text-gray-700 border-b-2 border-gray-200">
                <div className="flex items-center gap-2">
                  <Moon className="size-5" />
                  Dinner
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {menu.map((item, index) => (
              <tr
                key={item.day}
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="px-4 py-3 border-b border-gray-200 text-gray-900">
                  {item.day}
                </td>
                <td className="px-4 py-3 border-b border-gray-200 text-gray-700">
                  {item.breakfast}
                </td>
                <td className="px-4 py-3 border-b border-gray-200 text-gray-700">
                  {item.lunch}
                </td>
                <td className="px-4 py-3 border-b border-gray-200 text-gray-700">
                  {item.dinner}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
