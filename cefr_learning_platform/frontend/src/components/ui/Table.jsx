import React, { useState } from 'react';
import { cn } from '../../utils/cn';
import { ChevronUp, ChevronDown, Search, Filter, MoreHorizontal } from 'lucide-react';

const Table = React.forwardRef(({ 
  className, 
  children,
  ...props 
}, ref) => {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
      <table
        ref={ref}
        className={cn('w-full divide-y divide-gray-200 dark:divide-gray-700', className)}
        {...props}
      >
        {children}
      </table>
    </div>
  );
});

const TableHeader = React.forwardRef(({ 
  className, 
  children,
  ...props 
}, ref) => {
  return (
    <thead
      ref={ref}
      className={cn('bg-gray-50 dark:bg-gray-800', className)}
      {...props}
    >
      {children}
    </thead>
  );
});

const TableBody = React.forwardRef(({ 
  className, 
  children,
  ...props 
}, ref) => {
  return (
    <tbody
      ref={ref}
      className={cn('bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700', className)}
      {...props}
    >
      {children}
    </tbody>
  );
});

const TableRow = React.forwardRef(({ 
  className, 
  children,
  hover = true,
  ...props 
}, ref) => {
  return (
    <tr
      ref={ref}
      className={cn(
        hover && 'hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </tr>
  );
});

const TableHead = React.forwardRef(({ 
  className, 
  children,
  sortable = false,
  sortDirection = null,
  onSort,
  ...props 
}, ref) => {
  const handleSort = () => {
    if (sortable && onSort) {
      if (sortDirection === null) {
        onSort('asc');
      } else if (sortDirection === 'asc') {
        onSort('desc');
      } else {
        onSort(null);
      }
    }
  };

  return (
    <th
      ref={ref}
      className={cn(
        'px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider',
        sortable && 'cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
        className
      )}
      onClick={handleSort}
      {...props}
    >
      <div className="flex items-center gap-2">
        {children}
        {sortable && (
          <div className="flex flex-col">
            <ChevronUp
              className={cn(
                'w-3 h-3 -mb-1',
                sortDirection === 'asc' ? 'text-primary-500' : 'text-gray-400'
              )}
            />
            <ChevronDown
              className={cn(
                'w-3 h-3',
                sortDirection === 'desc' ? 'text-primary-500' : 'text-gray-400'
              )}
            />
          </div>
        )}
      </div>
    </th>
  );
});

const TableCell = React.forwardRef(({ 
  className, 
  children,
  ...props 
}, ref) => {
  return (
    <td
      ref={ref}
      className={cn('px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100', className)}
      {...props}
    >
      {children}
    </td>
  );
});

const TableActions = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <MoreHorizontal className="w-4 h-4 text-gray-500" />
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 z-10">
          <div className="py-1">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

const TableAction = ({ children, onClick, variant = 'default' }) => {
  const variantClasses = {
    default: 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700',
    danger: 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20',
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full text-left px-4 py-2 text-sm transition-colors',
        variantClasses[variant]
      )}
    >
      {children}
    </button>
  );
};

const DataTable = ({ 
  data,
  columns,
  loading = false,
  error = null,
  pagination,
  onPaginationChange,
  onSort,
  onFilter,
  onSearch,
  searchable = true,
  filterable = true,
  className,
  ...props 
}) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({});

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = null;
    }
    
    const newConfig = { key: direction ? key : null, direction };
    setSortConfig(newConfig);
    onSort?.(newConfig);
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    onSearch?.(value);
  };

  const handleFilter = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilter?.(newFilters);
  };

  const filteredData = React.useMemo(() => {
    let filtered = data || [];

    // Apply search
    if (searchTerm) {
      filtered = filtered.filter(item =>
        columns.some(column =>
          column.accessor(item)?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        filtered = filtered.filter(item => {
          const column = columns.find(col => col.key === key);
          if (column && column.filterOptions) {
            return column.accessor(item) === value;
          }
          return true;
        });
      }
    });

    // Apply sorting
    if (sortConfig.key && sortConfig.direction) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = columns.find(col => col.key === sortConfig.key)?.accessor(a);
        const bValue = columns.find(col => col.key === sortConfig.key)?.accessor(b);
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, searchTerm, filters, sortConfig, columns]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-500 mb-2">Error loading data</div>
        <div className="text-sm text-gray-500">{error}</div>
      </div>
    );
  }

  return (
    <div className={cn('space-y-4', className)}>
      {/* Search and Filters */}
      {(searchable || filterable) && (
        <div className="flex flex-col sm:flex-row gap-4">
          {searchable && (
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
          )}
          
          {filterable && (
            <div className="flex gap-2">
              {columns
                .filter(column => column.filterOptions)
                .map(column => (
                  <select
                    key={column.key}
                    value={filters[column.key] || ''}
                    onChange={(e) => handleFilter(column.key, e.target.value)}
                    className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">All {column.label}</option>
                    {column.filterOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <Table {...props}>
          <TableHeader>
            <TableRow>
              {columns.map(column => (
                <TableHead
                  key={column.key}
                  sortable={column.sortable}
                  sortDirection={sortConfig.key === column.key ? sortConfig.direction : null}
                  onSort={() => handleSort(column.key)}
                >
                  {column.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((row, index) => (
              <TableRow key={index}>
                {columns.map(column => (
                  <TableCell key={column.key}>
                    {column.cell ? column.cell(row) : column.accessor(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700 dark:text-gray-300">
            Showing {filteredData.length} of {data?.length || 0} results
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPaginationChange?.(pagination.page - 1)}
              disabled={pagination.page === 1}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Page {pagination.page} of {pagination.totalPages}
            </span>
            
            <button
              onClick={() => onPaginationChange?.(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
              className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

Table.displayName = 'Table';
TableHeader.displayName = 'TableHeader';
TableBody.displayName = 'TableBody';
TableRow.displayName = 'TableRow';
TableHead.displayName = 'TableHead';
TableCell.displayName = 'TableCell';

export { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableHead, 
  TableCell, 
  TableActions, 
  TableAction, 
  DataTable 
};
