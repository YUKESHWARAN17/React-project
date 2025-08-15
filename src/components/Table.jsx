import React from "react";

const TableHeading=[
  {
    colName:"Avatar"
  },
  {
    colName:"Name"
  },
  {
    colName:"Status"
  },
]

const TableData = [
  {
    avatar : "$$",
    name  : "Alice",
    status : "Active"
  },
  {
    avatar : "##",
    name  : "Bob",
    status : "Inactive"
  },
]

const Table = () => {
  return (
    <div className="container">
      <h2>User Data</h2>
      <table className="border border-collapse">
        <thead>
          <tr>
            {TableHeading.map((heading) =>(
              <th key={heading.colName} className="border border-gray-400 px-4 py-2">
                {heading.icon} {heading.colName}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          
        </tbody>
      </table>
    </div>
  );
};

export default Table;
