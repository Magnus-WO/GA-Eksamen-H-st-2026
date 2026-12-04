"use client";

import { useState } from "react";
import {
  createNewParticipant,
  checkAge,
} from "../(frontend)/filmkvelder/actions";

export type SignUpFormProps = {
  eventId: number;
};

export default function SignUpForm({ eventId }: SignUpFormProps) {
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>();
  const [successMessage, setSuccessMessage] = useState<string>();

  async function handleRegister(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      if (await checkAge(Number(age), eventId)) {
        const result = await createNewParticipant(
          name,
          email,
          Number(age),
          eventId,
        );

        if (result.success) {
          setSuccessMessage("Du er påmeldt!");
          setTimeout(() => {
            setSuccessMessage("");
          }, 5000);
          setEmail("");
          setName("");
          setAge("");
        } else {
          setErrorMessage(result.error);
          setTimeout(() => {
            setErrorMessage("");
          }, 5000);
        }
      } else {
        setErrorMessage(
          "Du er dessverre ikke gammel nok til å se denne filmen.",
        );
        setTimeout(() => {
          setErrorMessage("");
        }, 5000);
      }
    } catch (error) {
      setErrorMessage("Kunne ikke registrere, prøv igjen senere.");
      setTimeout(() => {
        setErrorMessage("");
      }, 5000);
    }
  }

  return (
    <form onSubmit={handleRegister} className="Form">
      <legend>Påmelding:</legend>

      <label>
        {" "}
        Fullt navn:
        <input
          type="text"
          required
          name="fullName"
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
      </label>
      <label>
        Alder:
        <input
          type="number"
          required
          min={0}
          name="age"
          onChange={(e) => setAge(e.target.value)}
          value={age}
        />
      </label>
      <label>
        Epost:
        <input
          type="email"
          required
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
        />
      </label>
      <button type="submit" className="Button">
        Meld meg på!
      </button>
      {successMessage !== "" && <p>{successMessage}</p>}
      {errorMessage !== "" && <p className="ErrorMessage">{errorMessage}</p>}
    </form>
  );
}
