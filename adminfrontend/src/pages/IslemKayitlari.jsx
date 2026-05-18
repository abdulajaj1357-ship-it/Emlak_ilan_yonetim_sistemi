import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../api";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/Common/PageHeader";
import DataTable from "../components/Common/DataTable";

function IslemKayitlari() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { admin } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (admin?.rol !== "super_admin") {
      navigate("/dashboard");
      return;
    }

    const fetchLogs = async () => {
      try {
        const response = await api.get("/auditlogs");
        setLogs(response.data);
      } catch (error) {
        console.error("Loglar alınırken hata:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, [admin, navigate]);

  const columns = [
    {
      header: "Tarih",
      className: "px-4",
      render: (log) => new Date(log.createdAt).toLocaleString("tr-TR")
    },
    { header: "Admin Adı", key: "adminAdi", className: "fw-medium text-capitalize" },
    {
      header: "İşlem",
      render: (log) => (
        <span className="badge bg-secondary rounded-pill fw-normal">
          {log.islem}
        </span>
      )
    },
    { header: "Detay", key: "detay", className: "text-muted small" },
    { header: "IP", key: "ip", className: "text-muted small" }
  ];

  if (loading) return <div className="p-4">Yükleniyor...</div>;

  return (
    <div className="container mt-4">
      <PageHeader title="İşlem Kayıtları" />
      <DataTable 
        columns={columns} 
        data={logs} 
        emptyMessage="Henüz bir işlem kaydı bulunmuyor."
      />
    </div>
  );
}

export default IslemKayitlari;
