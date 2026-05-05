import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase-config";
import { useNavigate } from "react-router-dom";
import { getUserByUid, createUser } from "../api/user";

const Main = () => {
  const navigate = useNavigate();

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      localStorage.setItem("uid", user.uid);

      const existingUser = await getUserByUid(user.uid);

      if (!existingUser) {
        await createUser({
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          avatar: user.photoURL,
          phone: user.phoneNumber || "",
          createdAt: new Date().toISOString(),
        });
      }

      navigate("/note");
    } catch (error) {
      console.error("Ошибка входа:", error);
    }
  };
  return (
    <div className="container-fluid">
      <div className="row pt-3 pb-3 bg-dark">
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
          <button className="btn btn-outline-light me-3">Выйти</button>
          <button className="btn btn-warning me-2">Регистрация</button>
        </div>
      </div>

      <div className="row " >
        <div className="col-4"></div>
        <div className="col-4 card shadow-lg border-0 rounded-4 mt-4 pb-4">
          <div className="text-center fs-2 text-danger">
            <i class="fa-solid fa-scissors text"></i>
          </div>

          <h2 className=" text-center">Регистрация</h2>
          <p className="text-center text-secondary">Создайте аккаунт для онлайн записи</p>
          <h6 className="mt-3 ps-2">Ваше имя</h6>
          <input type="text" placeholder="Username" className="form-control" />
          <h6 className="mt-3 ps-2">Телефон</h6>
          <input
            type="text"
            placeholder="Введите номер телефона"
            className="form-control"
          />
          <h6 className="pt-3 ps-2">Пароль</h6>
          <input type="text" placeholder="Пароль"  className="form-control"/>

          <button className="btn btn-danger form-control mt-3">Зарегистрироваться</button>
          <button
            onClick={loginWithGoogle}
            className="btn btn-outline-dark w-100 rounded-3 mt-3"
          >
            <i className="fa-brands fa-google me-2 "></i>
            Войти через Google
          </button>
        </div>
      </div>
    </div>
  );
};
export default Main;
