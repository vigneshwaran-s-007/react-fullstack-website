import axios from "axios";
import { useForm } from "react-hook-form";

function Register() {

  const {
    register,
    handleSubmit
  } = useForm();

  const onSubmit = async (data) => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        data
      );

      alert(res.data.message);

    } catch (err) {

      alert("Registration Failed");

    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Register</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Name"
          {...register("name")}
        />

        <br /><br />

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
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;