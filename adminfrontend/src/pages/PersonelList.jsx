import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getPersonel, deletePersonel } from "../redux/personelSlice";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../components/Common/PageHeader";
import DataTable from "../components/Common/DataTable";

function PersonelList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { ekip, yukleniyor } = useSelector((state) => state.personel);

  // 🔥 حالات البحث والفلترة
  const [searchTerm, setSearchTerm] = useState("");
  const [filterGorev, setFilterGorev] = useState("");

  useEffect(() => {
    dispatch(getPersonel());
  }, [dispatch]);

  // 🔥 منطق الفلترة (بحث بالاسم أو الوظيفة)
  const filtrelenmişEkip = ekip.filter((p) => {
    const matchSearch = p.adSoyad.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGorev = !filterGorev || p.gorev.toLowerCase().includes(filterGorev.toLowerCase());
    return matchSearch && matchGorev;
  });

  const handleDelete = (id) => {
    if (window.confirm("Bu personeli silmek istediğinize emin misiniz?")) {
      dispatch(deletePersonel(id));
    }
  };

  const columns = [
    {
      header: "Fotoğraf",
      style: { width: "100px" },
      render: (p) => (
        <img 
          src={p.fotograf ? `http://localhost:5000/${p.fotograf}` : "https://via.placeholder.com/50"} 
          alt="staff" 
          className="rounded-circle shadow-sm border"
          style={{ width: "55px", height: "55px", objectFit: "cover" }}
        />
      )
    },
    {
      header: "Ad Soyad",
      render: (p) => <div className="fw-bold text-primary">{p.adSoyad}</div>
    },
    {
      header: "Görev",
      render: (p) => <span className="badge bg-dark">{p.gorev}</span>
    },
    {
      header: "E-posta",
      key: "email",
      className: "text-muted"
    },
    {
      header: "İşlemler",
      className: "text-center",
      render: (p) => (
        <div onClick={(e) => e.stopPropagation()} className="d-inline-block">
          <Link to={`/dashboard/personel/${p._id}`} className="btn btn-outline-primary btn-sm me-1">
            <i className="bi bi-pencil"></i> Düzenle
          </Link>
          <button onClick={() => handleDelete(p._id)} className="btn btn-outline-danger btn-sm">
            <i className="bi bi-trash"></i> Sil
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="container mt-4">
      <PageHeader 
        title="Personel Listesi" 
        btnText="Yeni Personel" 
        btnLink="/dashboard/personel/add" 
      />

      {/* 🔥 شريط البحث والفلترة كما في الإعلانات */}
      <div className="card p-3 border-0 shadow-sm mb-3">
        <div className="row g-2">
          <div className="col-md-6">
            <input 
              type="text" 
              className="form-control" 
              placeholder="İsim ile ara..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <input 
              type="text" 
              className="form-control" 
              placeholder="Görevi ile ara (örn: Danışman)..." 
              value={filterGorev}
              onChange={(e) => setFilterGorev(e.target.value)}
            />
          </div>
        </div>
      </div>

      <DataTable 
        columns={columns} 
        data={filtrelenmişEkip} 
        onRowClick={(p) => navigate(`/dashboard/personel/${p._id}`)} 
        emptyMessage="Personel bulunamadı."
      />
    </div>
  );
}

export default PersonelList;