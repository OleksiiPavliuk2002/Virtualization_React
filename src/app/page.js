"use client";
import { useState, useCallback, useMemo } from "react";
import { generateUsers } from "./utils/data";
import dynamic from "next/dynamic";

const List = dynamic(() => import("react-virtualized").then(mod => ({ default: mod.List })), {
  ssr: false,
  loading: () => <div>Loading...</div>
});

export default function Home() {
  const users = generateUsers(100000);
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const scrollToIndex = useMemo(() => {
    if (!searchTerm) return undefined;
    const index = users.findIndex(user => 
      user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return index >= 0 ? index : undefined;
  }, [users, searchTerm]);

  const rowRenderer = useCallback(({ index, key, style }) => {
    const user = users[index];
    if (!user) return null;
    
    return (
      <div key={key} style={style} className="user-row">
        <p>
          <strong>{user.name}</strong>
        </p>
        <p>{user.email}</p>
      </div>
    );
  }, [users]);

  const listHeight = itemsPerPage * 50;

  return (
    <div className="container">
      <h1>User List with Virtualization</h1>
      <div className="controls">
        <label htmlFor="perPage">Items per page:</label>
        <select 
          id="perPage" 
          value={itemsPerPage}
          onChange={(e) => setItemsPerPage(Number(e.target.value))}
        >
          <option value={3}>3</option>
          <option value={5}>5</option>
          <option value={8}>8</option>
          <option value={10}>10</option>
        </select>
      </div>
      <input 
        type="text" 
        placeholder="Search by name..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div>
        <List
          width={600}
          height={listHeight}
          rowCount={users.length}
          rowHeight={50}
          rowRenderer={rowRenderer}
          scrollToIndex={scrollToIndex}
        />
      </div>
    </div>
  );
}
