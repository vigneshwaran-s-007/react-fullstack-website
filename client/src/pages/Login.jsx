import axios from "axios";
import { useForm } from "react-hook-form";

function Login() {

  const {
    register,
    handleSubmit
  } = useForm();

  const onSubmit = async (data) => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        data
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      alert(res.data.message);

    } catch (err) {

      alert("Login Failed");

    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Login</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          type="email"
          placeholder="Email"
          {...register("email")}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
          {...register("password")}
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;