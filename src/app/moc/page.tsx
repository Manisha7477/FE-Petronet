import Link from 'next/link';

export default function MocDetailsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <Link 
            href="/" 
            className="text-blue-600 hover:text-blue-800 inline-flex items-center"
          >
            <svg 
              className="w-4 h-4 mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M10 19l-7-7m0 0l7-7m-7 7h18" 
              />
            </svg>
            Back to Home
          </Link>
        </nav>

        {/* Page Header */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            MoC Details Page
          </h1>
          <p className="text-gray-600">
            Manage and view moc entries
          </p>
        </header>

        {/* Content Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-700 mb-4">
            This is the Digital Logbook module. Add your specific functionality here.
          </p>
          
          {/* Add your module-specific content, forms, tables, etc. */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800">
              💡 Tip: Replace this placeholder content with your actual module functionality
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}