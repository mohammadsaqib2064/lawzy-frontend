import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatDateString } from './dateFormat';

/**
 * Export data to CSV format
 * @param {Array} data - Array of objects to export
 * @param {Array} columns - Array of column definitions [{key: 'field', label: 'Display Name'}]
 * @param {String} filename - Name of the file (without extension)
 */
export function exportToCSV(data, columns, filename = 'export') {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  // Create CSV header
  const headers = columns.map(col => col.label || col.key);
  const csvRows = [headers.join(',')];

  // Add data rows
  data.forEach(item => {
    const row = columns.map(col => {
      let value = item[col.key] || '';
      // Handle nested values
      if (col.nested) {
        value = col.nested.split('.').reduce((obj, key) => obj?.[key], item) || '';
      }
      // Format dates if it's a date field
      if (col.format === 'date' && value) {
        value = formatDateString(value, 'MM/DD/YYYY');
      }
      // Convert to string and escape commas and quotes
      value = String(value).replace(/"/g, '""');
      // Wrap in quotes if contains comma, quote, or newline
      if (value.includes(',') || value.includes('"') || value.includes('\n')) {
        value = `"${value}"`;
      }
      return value;
    });
    csvRows.push(row.join(','));
  });

  // Create blob and download
  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export data to PDF format
 * @param {Array} data - Array of objects to export
 * @param {Array} columns - Array of column definitions [{key: 'field', label: 'Display Name'}]
 * @param {String} title - Title of the document
 * @param {String} filename - Name of the file (without extension)
 */
export function exportToPDF(data, columns, title = 'Export', filename = 'export') {
  if (!data || data.length === 0) {
    throw new Error('No data to export');
  }

  const doc = new jsPDF();
  
  // Add title
  doc.setFontSize(18);
  doc.text(title, 14, 22);
  
  // Add export date
  doc.setFontSize(10);
  doc.setTextColor(100, 100, 100);
  doc.text(`Exported on: ${new Date().toLocaleDateString()}`, 14, 30);
  doc.setTextColor(0, 0, 0);

  // Prepare table data
  const tableData = data.map(item => {
    return columns.map(col => {
      let value = item[col.key] || '';
      // Handle nested values
      if (col.nested) {
        value = col.nested.split('.').reduce((obj, key) => obj?.[key], item) || '';
      }
      // Format dates if it's a date field
      if (col.format === 'date' && value) {
        value = formatDateString(value, 'MM/DD/YYYY');
      }
      // Convert to string and truncate if too long
      value = String(value);
      if (value.length > 50) {
        value = value.substring(0, 47) + '...';
      }
      return value;
    });
  });

  const tableColumns = columns.map(col => col.label || col.key);

  // Add table using autoTable function
  autoTable(doc, {
    head: [tableColumns],
    body: tableData,
    startY: 35,
    styles: {
      fontSize: 9,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [79, 70, 229], // Primary color
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [245, 245, 250],
    },
    margin: { top: 35 },
  });

  // Save PDF
  doc.save(`${filename}_${new Date().toISOString().split('T')[0]}.pdf`);
}

/**
 * Export clients data
 * Exports only the fields visible in the table: Name, Contact Information (Email, Phone), Status, Cases
 */
export function exportClients(clients, format = 'csv') {
  const columns = [
    { key: 'fullName', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'status', label: 'Status' },
    { key: 'caseCount', label: 'Cases' },
  ];

  if (format === 'csv') {
    exportToCSV(clients, columns, 'clients');
  } else if (format === 'pdf') {
    exportToPDF(clients, columns, 'Clients Export', 'clients');
  }
}

/**
 * Export cases data
 * Exports only the fields visible in the table: Case Title, Client, Status, Priority, Deadline
 */
export function exportCases(cases, format = 'csv') {
  const columns = [
    { key: 'title', label: 'Case Title' },
    { key: 'clientName', label: 'Client' },
    { key: 'status', label: 'Status' },
    { key: 'priority', label: 'Priority' },
    { key: 'deadline', label: 'Deadline', format: 'date' },
  ];

  if (format === 'csv') {
    exportToCSV(cases, columns, 'cases');
  } else if (format === 'pdf') {
    exportToPDF(cases, columns, 'Cases Export', 'cases');
  }
}
