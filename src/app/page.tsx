import Link from 'next/link';
import { modules } from './utils/modules-config';
import Header from './components/common/Header';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="h-[calc(100vh-64px)] overflow-y-auto">
        <div className="w-full py-5 px-4">
          {/* Header Section */}
          <header className="mb-6">
            <h1 className="text-xl font-semibold text-gray-900">
              Welcome, Manisha Verma
            </h1>
            <p className="text-sm text-gray-600">Operator - Bangalore</p>
            <p className="text-sm text-gray-600">
              Wednesday, October 15, 2025 &nbsp; | &nbsp; 12:25 PM &nbsp; | &nbsp; System Online
            </p>
          </header>

          {/* Module Sections */}
          <div className="space-y-5">
            {modules.map((module) => (
              <section
                key={module.id}
                className="bg-white rounded-l border border-gray-200 p-3"
              >
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  {module.name}
                </h2>
                {/* Submodules Grid: 5 per row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
                  {module.submodules.map((submodule) => (
                    <Link key={submodule.id} href={submodule.route}>
                      <div
                        className="group flex flex-col items-center justify-center h-40 bg-white rounded-lg transition-all cursor-pointer transform hover:scale-105"
                        style={{ boxShadow: '0 0 15px rgba(0,0,0,0.2)' }}
                      >
                        {/* Icon */}
                        <div className="rounded-full flex items-center justify-center transition-all mb-3">
                          <img
                            src={submodule.icon}
                            alt={submodule.name}
                            className="w-24 h-24"
                          />
                        </div>
                        {/* Title */}
                        <h3 className="text-l font-semibold text-gray-700 text-center leading-tight transition-colors group-hover:text-blue-600 line-clamp-2">
                          {submodule.name}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
