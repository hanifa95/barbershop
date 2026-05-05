import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase-config";


const Note = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [master, setMaster] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const services = [
    { id: 1, name: "Стрижка + борода", time: "60 мин", price: 800 },
    { id: 2, name: "Мужская стрижка", time: "45 мин", price: 1200 },
  ];

  const masters = ["Алексей", "Дмитрий", "Иван"];

  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("uid");
    navigate("/");
  };

  return (
    <div className="container py-4">
      <div className="row pt-3 pb-3 bg-secondary shadow-lg border-0 rounded-4">
        <div className="col-4">
          <h3 className="text-light ps-3">
            {" "}
            <i class="fa-solid fa-bone text-light fs-5 pe-5"></i>BarberShop{" "}
          </h3>
        </div>
        <div className="col-4">
          <h5 className="text-light text-center">Главная</h5>
        </div>
        <div className="col-4 text-end">
          <button className="btn btn-outline-light me-3" onClick={logout}>
            Выйти
          </button>
          <button className="btn btn-warning me-2">Регистрация</button>
        </div>
      </div>

      <h2 className="text-center mb-3 pt-5">Онлайн запись</h2>
      <p className="text-center text-secondary mb-5">
        Выберите услугу, мастера и время
      </p>

      {/* STEPPER */}
      <div className="d-flex justify-content-center mb-5">
        {[1, 2, 3, 4].map((s) => (
          <div key={s} className="text-center mx-3">
            <div
              className={`rounded-circle ${
                step >= s ? "bg-dark text-white" : "bg-light"
              }`}
              style={{
                width: 40,
                height: 40,
                lineHeight: "40px",
              }}
            >
              {s}
            </div>
          </div>
        ))}
      </div>

      {/* STEP 1 - УСЛУГА */}
      {step === 1 && (
        <div className="row justify-content-center">
          {services.map((item) => (
            <div
              key={item.id}
              className={`col-4 card p-4 m-2 ${
                service?.id === item.id ? "border border-3 border-dark" : ""
              }`}
              style={{ cursor: "pointer", transition: "0.3s" }}
              onClick={() => setService(item)}
            >
              <h4>{item.name}</h4>
              <p className="text-secondary">{item.time}</p>
              <h5 className="text-danger">{item.price} сом</h5>
            </div>
          ))}

          <button
            className="btn btn-dark col-2 mt-4"
            disabled={!service}
            onClick={() => setStep(2)}
          >
            Далее
          </button>
        </div>
      )}

      {/* STEP 2 - МАСТЕР */}
      {step === 2 && (
        <div className="text-center">
          <h4 className="mb-4">Выберите мастера</h4>

          {masters.map((m, i) => (
            <div
              key={i}
              className={`p-3 border rounded mb-2 ${
                master === m ? "bg-dark text-white" : ""
              }`}
              style={{ cursor: "pointer" }}
              onClick={() => setMaster(m)}
            >
              {m}
            </div>
          ))}

          <div className="mt-4">
            <button
              className="btn btn-secondary me-3"
              onClick={() => setStep(1)}
            >
              Назад
            </button>
            <button
              className="btn btn-dark"
              disabled={!master}
              onClick={() => setStep(3)}
            >
              Далее
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 - ДАТА */}
      {step === 3 && (
        <div className="text-center">
          <h4 className="mb-4">Выберите дату и время</h4>

          <input
            type="date"
            className="form-control mb-3"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="time"
            className="form-control"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <div className="mt-4">
            <button
              className="btn btn-secondary me-3"
              onClick={() => setStep(2)}
            >
              Назад
            </button>
            <button
              className="btn btn-dark"
              disabled={!date || !time}
              onClick={() => setStep(4)}
            >
              Далее
            </button>
          </div>
        </div>
      )}

      {/* STEP 4 - ПОДТВЕРЖДЕНИЕ */}
      {step === 4 && (
        <div className="text-center">
          <h4 className="mb-4">Подтверждение</h4>

          <p>
            <b>Услуга:</b> {service.name}
          </p>
          <p>
            <b>Мастер:</b> {master}
          </p>
          <p>
            <b>Дата:</b> {date}
          </p>
          <p>
            <b>Время:</b> {time}
          </p>

          <div className="mt-4">
            <button
              className="btn btn-secondary me-3"
              onClick={() => setStep(3)}
            >
              Назад
            </button>
            <button
              className="btn btn-success"
              onClick={() => alert("Вы успешно записались!")}
            >
              Подтвердить
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Note;
