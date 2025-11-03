import React, { ReactNode } from "react";

// Props for Table
interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  children: ReactNode;
}

// Props for TableHeader
interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode;
}

// Props for TableBody
interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  children: ReactNode;
}

// Props for TableRow
interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  children: ReactNode;
}

// ✅ Updated Props for TableCell
interface TableCellProps extends React.HTMLAttributes<HTMLTableCellElement> {
  children: ReactNode;
  isHeader?: boolean;
  colSpan?: number;
  rowSpan?: number;
}

// Table Component
const Table: React.FC<TableProps> = ({ children, className = "", ...rest }) => {
  return (
    <table className={`min-w-full border-collapse ${className}`} {...rest}>
      {children}
    </table>
  );
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({ children, className = "", ...rest }) => {
  return (
    <thead className={className} {...rest}>
      {children}
    </thead>
  );
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({ children, className = "", ...rest }) => {
  return (
    <tbody className={className} {...rest}>
      {children}
    </tbody>
  );
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({ children, className = "", ...rest }) => {
  return (
    <tr className={className} {...rest}>
      {children}
    </tr>
  );
};

// ✅ TableCell Component (fixed)
const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className = "",
  colSpan,
  rowSpan,
  ...rest
}) => {
  const CellTag = isHeader ? "th" : "td";
  return (
    <CellTag
      className={`px-4 py-2 text-sm text-left align-middle ${className}`}
      colSpan={colSpan}
      rowSpan={rowSpan}
      {...rest}
    >
      {children}
    </CellTag>
  );
};

export { Table, TableHeader, TableBody, TableRow, TableCell };
