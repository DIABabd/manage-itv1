import Link from 'next/link';

export default function Home() {
  const tools = [
    {
      name: 'Weight Tracking',
      description: 'Log daily weight with notes. View trends and export data.',
      href: '/weight',
      icon: '⚖️',
      color: 'bg-blue-500',
    },
    {
      name: 'Gym Tracking',
      description: 'Track workouts, exercises, sets, and personal records.',
      href: '/gym',
      icon: '💪',
      color: 'bg-green-500',
    },
    {
      name: 'Salary Management',
      description: 'Manage income, split into envelopes, and track expenses.',
      href: '/salary',
      icon: '💰',
      color: 'bg-yellow-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Manage It</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your personal life management hub. Track your health, fitness, and finances all in one place.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Link
              key={tool.name}
              href={tool.href}
              className="group block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <div className="p-6">
                <div className={`w-12 h-12 ${tool.color} rounded-lg flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  {tool.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {tool.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {tool.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Getting Started</h2>
            <p className="text-gray-600 mb-6">
              Choose a tool above to start tracking different aspects of your life.
              All data is stored locally on your device for complete privacy.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">📱 Mobile Friendly</h3>
                <p className="text-gray-600">Optimized for all devices</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">🔒 Private</h3>
                <p className="text-gray-600">All data stays on your device</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">📊 Visual</h3>
                <p className="text-gray-600">Charts and summaries</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
