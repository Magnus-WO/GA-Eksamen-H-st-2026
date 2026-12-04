"use server";
import { getPayload } from "payload";
import config from "@payload-config";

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
    const updatedEvent = await payload.update({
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
  } catch (error) {
    return {
      success: false,
      error: "Kunne ikke legge deg til, prøv igjen senere",
    };
  }
}
