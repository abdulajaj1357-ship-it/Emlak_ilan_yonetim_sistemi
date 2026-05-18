import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../api";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/Common/PageHeader";
import DataTable from "../components/Common/DataTable";

function AdminYonetimi() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const { admin } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (admin?.rol !== "super_admin") {
      navigate("/dashboard");
      return;
    }
    fetchAdmins();
  }, [admin, navigate]);

  const fetchAdmins = async () => {
    try {
      const response = await api.get("/admin");
      setAdmins(response.data);
    } catch (error) {
      console.error("Adminler alınırken hata:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bu admini silmek istediğinize emin misiniz?")) {
      try {
        await api.delete(`/admin/${id}`);
        fetchAdmins();
      } catch (error) {
        alert(error.response?.data?.error || "Silme işlemi başarısız");
      }
    }
  };

  const columns = [
    {
      header: "Admin Adı",
      className: "px-4",
      render: (adm) => (
        <div className="fw-medium text-capitalize d-flex align-items-center">
          <img
            src={adm.fotograf ? `http://localhost:5000${adm.fotograf}` : "https://via.placeholder.com/40"}
            alt="profil"
            className="rounded-circle me-3"
            width="40"
            height="40"
            style={{ objectFit: "cover" }}
          />
          {adm.Admin_Adi}
        </div>
      )
    },
    { header: "Email", key: "email", className: "text-muted" },
    {
      header: "Rol",
      render: (adm) => (
        adm.rol === "super_admin" ? (
          <span className="badge bg-danger rounded-pill">Super Admin</span>
        ) : (
          <span className="badge bg-primary rounded-pill">Admin</span>
        )
      )
    },
    {
      header: "İşlemler",
      className: "text-end pe-4",
      render: (adm) => (
        <>
          <button
            className="btn btn-sm btn-outline-primary me-2"
            onClick={(e) => { e.stopPropagation(); navigate(`/dashboard/admin-yonetimi/edit/${adm._id}`, { state: adm }); }}
          >
            <i className="bi bi-pencil"></i> Düzenle
          </button>
          {adm._id !== admin?._id && (
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={(e) => { e.stopPropagation(); handleDelete(adm._id); }}
            >
              <i className="bi bi-trash"></i> Sil
            </button>
          )}
        </>
      )
    }
  ];

  if (loading) return <div className="p-4">Yükleniyor...</div>;

  return (
    <div className="container mt-4">
      <PageHeader
        title="Admin Yönetimi"
        btnText="Yeni Admin Ekle"
        btnLink="/dashboard/admin-yonetimi/add"
      />
      <DataTable columns={columns} data={admins} />
    </div>
  );
}

export default AdminYonetimi;
