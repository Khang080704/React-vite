import { useState, useEffect } from "react";
import "./App.css";

function App() {
    const [users, setUsers] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredUsers, setFilteredUsers] = useState([]);

    async function LoadPage(pageNum) {
        try {
            const res = await fetch(
                `https://reqres.in/api/users?page=${pageNum}&per_page=2`,
                {
                    headers: {
                        "x-api-key": "reqres-free-v1",
                    },
                }
            );
            const data = await res.json();
            setUsers(data.data);
            setFilteredUsers(data.data);
            setTotalPages(data.total_pages);
            setPage(pageNum);
        } catch (error) {
            console.error("Error loading data:", error);
        }
    }

    useEffect(() => {
        LoadPage(1);
    }, []);

    useEffect(() => {
        if (searchTerm === "") {
            setFilteredUsers(users);
        } else {
            const filtered = users.filter(
                (user) =>
                    user.first_name
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    user.last_name
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()) ||
                    user.email.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredUsers(filtered);
        }
    }, [searchTerm, users]);

    const handleSearch = () => {
        // Search is handled by useEffect
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            LoadPage(newPage);
            setSearchTerm("");
        }
    };

    const renderPagination = () => {
        const pages = [];

        // Previous button
        pages.push(
            <li key="prev">
                <button
                    className={`px-3 py-2 border border-gray-300 rounded-l-md ${
                        page === 1
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-white text-blue-600 hover:bg-gray-50"
                    }`}
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                >
                    «
                </button>
            </li>
        );

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            pages.push(
                <li key={i}>
                    <button
                        className={`px-3 py-2 border-t border-b border-r border-gray-300 ${
                            page === i
                                ? "bg-blue-600 text-white"
                                : "bg-white text-blue-600 hover:bg-gray-50"
                        }`}
                        onClick={() => handlePageChange(i)}
                    >
                        {i}
                    </button>
                </li>
            );
        }

        // Next button
        pages.push(
            <li key="next">
                <button
                    className={`px-3 py-2 border-t border-b border-r border-gray-300 rounded-r-md ${
                        page === totalPages
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : "bg-white text-blue-600 hover:bg-gray-50"
                    }`}
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === totalPages}
                >
                    »
                </button>
            </li>
        );

        return pages;
    };

    return (
      <div className="min-h-screen flex flex-col">
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <nav className="flex justify-between items-center max-w-7xl mx-auto">
            <div className="flex items-center">
              <a href="#" className="mr-3" title="Home">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="#1e3a8a"
                  className="bi bi-house-door-fill"
                  viewBox="0 0 16 16"
                >
                  <path d="M6.5 14.5v-3.505c0-.245.25-.495.5-.495h2c.25 0 .5.25.5.5v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5Z"/>
                </svg>
              </a>
            </div>
            <div className="flex gap-2 max-w-lg w-full">
              <input
                id="searchInput"
                type="search"
                className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && handleSearch()
                }
              />
              <button
                id="searchBtn"
                className="px-6 py-2 bg-white border border-green-600 text-green-600 rounded hover:bg-green-50 font-medium"
                onClick={handleSearch}
              >
                Search
              </button>
            </div>
          </nav>
        </div>

        <div className="flex-1 flex gap-4 px-6 py-6 max-w-7xl mx-auto w-full">
          <div className="w-80">
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">Side Bar</h3>
              <h2 className="text-xl font-bold text-gray-900">Special title treatment</h2>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-lg shadow-sm">
              <div className="border-b border-gray-200 px-6 py-4">
                <h3 className="text-lg font-semibold text-gray-700">Main Content</h3>
              </div>
              <div className="p-6">
                <div className="overflow-hidden rounded-lg border border-gray-200">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-blue-100">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">
                          #
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">
                          First
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">
                          Last
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">
                          Avatar
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredUsers.length > 0 ? (
                        filteredUsers.map((user, index) => (
                          <tr
                            key={user.id}
                            className="hover:bg-gray-50"
                          >
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                              {(page - 1) * 2 +
                                index +
                                1}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {user.first_name}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {user.last_name}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {user.email}
                            </td>
                            <td className="px-6 py-4">
                              <img
                                src={user.avatar}
                                alt={`${user.first_name} ${user.last_name}`}
                                className="w-14 h-14 rounded-full object-cover"
                              />
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="5"
                            className="px-6 py-8 text-center text-sm text-gray-500"
                          >
                            No users found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-center mt-6">
                  <ul id="pagination" className="flex list-none gap-1">
                    {renderPagination()}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="bg-white border-t border-gray-200 py-4 text-center text-sm text-gray-600">
          © 2025 Your Company
        </footer>
      </div>
    );
}

export default App;
