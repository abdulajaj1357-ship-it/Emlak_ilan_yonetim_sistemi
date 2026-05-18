import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { girisYap } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import loginBg from "../images/loginBg.png";
import AnimatedInput from "../components/UI/AnimatedInput";

function Login() {
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { admin, yukleniyor, hata } = useSelector((state) => state.auth);

  // -------------------------- GİRİŞ  BUTONA BASILDIĞINDA ÇALIŞAN FONKSİYON 
  const girisFonksiyon = (e) => {
    e.preventDefault();
    dispatch(girisYap({ email, sifre }));
  };

  useEffect(() => {
    if (admin) {
      navigate("/dashboard");
    }
  }, [admin]);

  return (
    <div
      style={{
        backgroundImage: `url(${loginBg})`,
        backgroundSize: "cover",
      }}
    >
      <div
        className="container align-content-center vh-100 "
        style={{ width: "400px" }}
      >
        <form onSubmit={girisFonksiyon}>
          <div>
            <h2 className="text-center text-white">Giriş yap</h2>
          </div>

          <div className="row mt-4">
            <div className="col">
              <AnimatedInput 
                label="E-posta" 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
              />
            </div>
          </div>

          <div className="row mt-3">
            <div className="col">
              <AnimatedInput 
                label="Şifre" 
                type="password" 
                value={sifre} 
                onChange={(e) => setSifre(e.target.value)} 
              />
            </div>
          </div>
          <style>
            {`
              .forgot-password-link {
                color: white;
                text-decoration: none;
                font-size: 0.95rem;
                cursor: pointer;
                opacity: 0.8;
                transition: all 0.3s ease;
              }
              .forgot-password-link:hover {
                opacity: 1;
                color: #ff4d4d !important;
                text-shadow: 0 0 10px rgba(255, 77, 77, 0.6);
                text-decoration: underline;
              }
            `}
          </style>
          <div className="text-end mt-2 px-3">
            <span 
              onClick={() => navigate("/forgot-password")} 
              className="forgot-password-link"
            >
              Şifremi unuttum?
            </span>
          </div>
          <div className="text-center">
            <button
              className="btn btn-danger mt-3 rounded-pill"
              style={{ width: "170px" }}
              type="submit"
            >
              {yukleniyor ? "yükleniyor..." : "giriş yap"}
            </button>
          </div>
        </form>

        {hata && (
          <div className="alert alert-warning mt-3 " role="alert">
            <p>{hata}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
