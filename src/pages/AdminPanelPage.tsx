import React, { useEffect, useState } from 'react';
import { adminUserService } from '../api/userService';
import { useNavigate } from 'react-router-dom';

const AdminPanelPage: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const navigate = useNavigate();

  const fetchUsers = async () => {
    const res = await adminUserService.getAll(page, 5);
    setUsers(res.data.content);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => { fetchUsers(); }, [page]);

  const toggleStatus = async (user: any) => {
    if (user.active) await adminUserService.deactivate(user.id);
    else await adminUserService.activate(user.id);
    fetchUsers();
  };

  return (
    <div className="container py-5 text-white">
      <h2 className="fw-bold mb-4">User Management</h2>
      <div className="table-responsive bg-white rounded-4 p-3 shadow-lg">
        <table className="table table-hover align-middle m-0">
          <thead className="table-light">
            <tr>
              <th>User</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="fw-bold text-dark">{u.name} {u.surname}</div>
                  <div className="small text-muted">{u.email}</div>
                </td>
                <td>
                  <span className={`badge ${u.active ? 'bg-success' : 'bg-danger'}`}>
                    {u.active ? 'Active' : 'Blocked'}
                  </span>
                </td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button className={`btn btn-dark ps-4 pe-4`}
                            onClick={() => toggleStatus(u)}>
                      {u.active ? 'Block' : 'Unblock'}
                    </button>
                    <button className="btn btn-sm btn-dark ps-4 pe-4" style={{ backgroundColor: '#0a192f'}}  onClick={() => navigate(`/admin/users/edit/${u.id}`, { state: u })}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-dark ps-4 pe-4" style={{ backgroundColor: '#0a192f'}}  onClick={() => navigate(`/admin/users/${u.id}/cards`)}>
                      Cards
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="d-flex justify-content-center mt-4 gap-2">
        <button className="btn btn-dark" style={{ backgroundColor: '#0a192f'}} disabled={page === 0} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span className="align-self-center">Page {page + 1} of {totalPages}</span>
        <button className="btn btn-dark" style={{ backgroundColor: '#0a192f'}} disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
};

export default AdminPanelPage;