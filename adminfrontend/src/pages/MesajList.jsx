import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getMesajlar, deleteMesaj } from "../redux/mesajSlice";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/Common/PageHeader";
import DataTable from "../components/Common/DataTable";

function MesajList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mesajlar, yukleniyor } = useSelector((state) => state.mesaj);

  useEffect(() => {
    dispatch(getMesajlar());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Bu mesajı silmek istediğinize emin misiniz?")) {
      dispatch(deleteMesaj(id));
    }
  };

  const columns = [
    {
      header: "Gönderen",
      render: (m) => <div className="fw-bold">{m.adSoyad}</div>
    },
    { header: "E-posta", key: "eposta" },
    { header: "Telefon", key: "telefon" },
    {
      header: "Tarih",
      render: (m) => new Date(m.createdAt).toLocaleDateString("tr-TR")
    },
    {
      header: "İşlemler",
      render: (m) => (
        <div onClick={(e) => e.stopPropagation()}>
          <button onClick={() => handleDelete(m._id)} className="btn btn-outline-danger btn-sm">
            Sil
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="container mt-4">
      <PageHeader title="Gelen Mesajlar" />
      
      <DataTable 
        columns={columns} 
        data={mesajlar} 
        onRowClick={(m) => navigate(`/dashboard/mesajlar/${m._id}`)} 
      />
    </div>
  );
}

export default MesajList;