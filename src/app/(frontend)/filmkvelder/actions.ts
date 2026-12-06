"use server";
import { getPayload, APIError } from "payload";
import config from "@payload-config";
import { log } from "console";

export async function createNewParticipant(
  name: string,
  email: string,
  age: number,
  eventId: number,
) {
  const payload = await getPayload({ config });

  try {
    const chosenEvent = await payload.findByID({
      collection: "filmkvelder",
      id: eventId,
    });
    await payload.update({
      collection: "filmkvelder",
      id: eventId,
      data: {
        participents: [
          ...(chosenEvent.participents ?? []),
          { fullName: name, age: age, email: email },
        ],
      },
    });

    return {
      success: true,
    };
  } catch (error: any) {
    const emailError = error?.data?.errors.find((e: any) => e.path === "email");
    const nameError = error?.data?.errors.find(
      (e: any) => e.path === "full_name",
    );
    log("error er", error);

    if (emailError || nameError) {
      return { success: false, error: "Du er allerede registrert" };
    }
    return {
      success: false,
      error: "Kunne ikke legge deg til, prøv igjen senere",
    };
  }
}

export async function checkAge(participentAge: number, eventId: number) {
  const payload = await getPayload({ config });
  const chosenEvent = await payload.findByID({
    collection: "filmkvelder",
    id: eventId,
  });
  if (participentAge >= chosenEvent.eventAge) {
    return true;
  } else {
    return false;
  }
}
