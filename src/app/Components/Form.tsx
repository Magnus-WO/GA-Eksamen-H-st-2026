"use client";

export default function Form() {
  return (
    <form action="" className="Form">
      <legend>Påmelding:</legend>

      <label>
        {" "}
        Fullt navn:
        <input type="text" required name="fullName" />
      </label>
      <label>
        Alder:
        <input type="number" required min={0} name="age" />
      </label>
      <label>
        Epost:
        <input type="email" required name="email" />
      </label>
      <button type="submit" className="Button">
        Meld meg på!
      </button>
    </form>
  );
}
