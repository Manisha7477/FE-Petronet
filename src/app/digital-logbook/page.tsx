'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import BasicTable from '../components/common/BasicTable';
import { ITableData } from '../utils/types';

export default function DigitalLogbookPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const itemsPerPage = 5;

  // Updated table headers with 5 fields
  const tableHeader = [
    { name: 'slNo', display: 'S.No' },
    { name: 'shiftId', display: 'Shift ID' },
    { name: 'employeeName', display: 'Employee Name' },
    { name: 'shiftTime', display: 'Shift Time' },
    { name: 'date', display: 'Date' },
    { name: 'action', display: 'Actions' },
  ];

  // 25 hardcoded entries for testing pagination
  const allTableData: ITableData[] = [
    {
      shiftId: 'SH-001',
      employeeName: 'John Doe',
      shiftTime: '08:00 AM - 04:00 PM',
      date: '2024-10-16T08:00:00',
    },
    {
      shiftId: 'SH-002',
      employeeName: 'Jane Smith',
      shiftTime: '09:00 AM - 05:00 PM',
      date: '2024-10-16T09:00:00',
    },
    {
      shiftId: 'SH-003',
      employeeName: 'Mike Johnson',
      shiftTime: '10:00 AM - 06:00 PM',
      date: '2024-10-16T10:00:00',
    },
    {
      shiftId: 'SH-004',
      employeeName: 'Sarah Williams',
      shiftTime: '08:00 AM - 04:00 PM',
      date: '2024-10-16T08:00:00',
    },
    {
      shiftId: 'SH-005',
      employeeName: 'David Brown',
      shiftTime: '12:00 PM - 08:00 PM',
      date: '2024-10-16T12:00:00',
    },
    {
      shiftId: 'SH-006',
      employeeName: 'Emily Davis',
      shiftTime: '02:00 PM - 10:00 PM',
      date: '2024-10-16T14:00:00',
    },
    {
      shiftId: 'SH-007',
      employeeName: 'Robert Miller',
      shiftTime: '03:00 PM - 11:00 PM',
      date: '2024-10-16T15:00:00',
    },
    {
      shiftId: 'SH-008',
      employeeName: 'Lisa Anderson',
      shiftTime: '04:00 PM - 12:00 AM',
      date: '2024-10-16T16:00:00',
    },
    {
      shiftId: 'SH-009',
      employeeName: 'James Wilson',
      shiftTime: '05:00 PM - 01:00 AM',
      date: '2024-10-16T17:00:00',
    },
    {
      shiftId: 'SH-010',
      employeeName: 'Patricia Martinez',
      shiftTime: '06:00 PM - 02:00 AM',
      date: '2024-10-16T18:00:00',
    },
    {
      shiftId: 'SH-011',
      employeeName: 'Michael Garcia',
      shiftTime: '07:00 PM - 03:00 AM',
      date: '2024-10-16T19:00:00',
    },
    {
      shiftId: 'SH-012',
      employeeName: 'Jennifer Rodriguez',
      shiftTime: '08:00 PM - 04:00 AM',
      date: '2024-10-16T20:00:00',
    },
    {
      shiftId: 'SH-013',
      employeeName: 'William Taylor',
      shiftTime: '08:00 AM - 04:00 PM',
      date: '2024-10-15T08:00:00',
    },
    {
      shiftId: 'SH-014',
      employeeName: 'Elizabeth Thomas',
      shiftTime: '09:00 AM - 05:00 PM',
      date: '2024-10-15T09:00:00',
    },
    {
      shiftId: 'SH-015',
      employeeName: 'Christopher Lee',
      shiftTime: '10:00 AM - 06:00 PM',
      date: '2024-10-15T10:00:00',
    },
    {
      shiftId: 'SH-016',
      employeeName: 'Jessica White',
      shiftTime: '11:00 AM - 07:00 PM',
      date: '2024-10-15T11:00:00',
    },
    {
      shiftId: 'SH-017',
      employeeName: 'Daniel Harris',
      shiftTime: '02:00 PM - 10:00 PM',
      date: '2024-10-15T14:00:00',
    },
    {
      shiftId: 'SH-018',
      employeeName: 'Ashley Martin',
      shiftTime: '03:00 PM - 11:00 PM',
      date: '2024-10-15T15:00:00',
    },
    {
      shiftId: 'SH-019',
      employeeName: 'Matthew Thompson',
      shiftTime: '04:00 PM - 12:00 AM',
      date: '2024-10-15T16:00:00',
    },
    {
      shiftId: 'SH-020',
      employeeName: 'Amanda Clark',
      shiftTime: '06:00 PM - 02:00 AM',
      date: '2024-10-15T18:00:00',
    },
    {
      shiftId: 'SH-021',
      employeeName: 'Joshua Lewis',
      shiftTime: '07:00 PM - 03:00 AM',
      date: '2024-10-15T19:00:00',
    },
    {
      shiftId: 'SH-022',
      employeeName: 'Melissa Walker',
      shiftTime: '08:00 AM - 04:00 PM',
      date: '2024-10-14T08:00:00',
    },
    {
      shiftId: 'SH-023',
      employeeName: 'Andrew Hall',
      shiftTime: '10:00 AM - 06:00 PM',
      date: '2024-10-14T10:00:00',
    },
    {
      shiftId: 'SH-024',
      employeeName: 'Stephanie Allen',
      shiftTime: '02:00 PM - 10:00 PM',
      date: '2024-10-14T14:00:00',
    },
    {
      shiftId: 'SH-025',
      employeeName: 'Ryan Young',
      shiftTime: '06:00 PM - 02:00 AM',
      date: '2024-10-14T18:00:00',
    },
  ];

  // Filter data based on search query
  const filteredData = useMemo(() => {
    if (!searchQuery) return allTableData;
    
    const query = searchQuery.toLowerCase();
    return allTableData.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(query)
      )
    );
  }, [searchQuery]);

  // Paginate the filtered data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return filteredData.slice(startIndex, endIndex);
  }, [filteredData, currentPage]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const handleClickEdit = (rowData: ITableData) => {
    console.log('Edit clicked:', rowData);
    alert(`Editing shift: ${rowData.shiftId}`);
  };

  const handleClickView = (rowData: ITableData) => {
    console.log('View clicked:', rowData);
    alert(`Viewing shift: ${rowData.shiftId}\nEmployee: ${rowData.employeeName}\nTime: ${rowData.shiftTime}`);
  };

  const handleDelete = (rowData: ITableData) => {
    console.log('Delete clicked:', rowData);
    if (confirm(`Are you sure you want to delete shift ${rowData.shiftId}?`)) {
      alert('Shift deleted successfully!');
    }
  };

  const handleAddNew = () => {
    console.log('Add new shift clicked');
    alert('Opening add new shift form...');
  };

  // Reset to page 1 when search query changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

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
            Digital Logbook
          </h1>
          <p className="text-gray-600">
            Manage and view shift schedules
          </p>
        </header>

        {/* Search and Add Button Section */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          {/* Search Box */}
          <div className="relative w-full sm:w-96">
            <input
              type="text"
              placeholder="Search by shift ID, employee name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <svg
              className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          {/* Add New Button */}
          <button
            onClick={handleAddNew}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add New Shift
          </button>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <BasicTable
            tableHeader={tableHeader}
            tableData={paginatedData}
            handleClickEditAction={handleClickEdit}
            handleClickViewAction={handleClickView}
            handleDeleteAction={handleDelete}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            showAddButton={true}
            addButtonLabel="Add New Shift"
            onAddButtonClick={handleAddNew}
          />
        </div>

        {/* Pagination */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-700">
            Showing{' '}
            <span className="font-semibold">
              {filteredData.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
            </span>{' '}
            to{' '}
            <span className="font-semibold">
              {Math.min(currentPage * itemsPerPage, filteredData.length)}
            </span>{' '}
            of <span className="font-semibold">{filteredData.length}</span> entries
            {searchQuery && (
              <span className="text-gray-500 ml-2">
                (filtered from {allTableData.length} total)
              </span>
            )}
          </p>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              First
            </button>
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Previous
            </button>
            
            {/* Page Numbers */}
            <div className="flex gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-2 border rounded-lg transition ${
                      currentPage === pageNum
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Next
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages || totalPages === 0}
              className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Last
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}