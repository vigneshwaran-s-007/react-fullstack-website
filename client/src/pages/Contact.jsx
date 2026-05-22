import axios from "axios";

import { useForm } from "react-hook-form";

function Contact() {

  const {
    register,
    handleSubmit,
    reset
  } = useForm();

  const onSubmit = async (data) => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/contact",
        data
      );

      alert(res.data.message);

      reset();

    } catch (err) {

      alert("Error");

    }
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        <input
          placeholder="Name"
          {...register("name")}
        />

        <br /><br />

        <input
          placeholder="Email"
          {...register("email")}
        />

        <br /><br />

        <textarea
          placeholder="Message"
          {...register("message")}
        />

        <br /><br />

        <button type="submit">
          Send
        </button>

      </form>

    </div>
  );
}

export default Contact;