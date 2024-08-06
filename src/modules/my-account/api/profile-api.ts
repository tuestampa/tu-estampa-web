import { sleep } from "@/modules/shared/util/sleep";
import {
  ProfileFormSchema,
  ProfilePasswordSchema,
} from "../zod-schemas/profile-schemas";
//import axios from "@/modules/shared/components/axios";

export async function updateProfile(_: ProfileFormSchema) {
  await sleep(300);

  //   await axios.put("/v1/profile", data);
}

export async function updatePassword(_: ProfilePasswordSchema) {
  await sleep(300);

  // await axios.put("/v1/profile/password", data);
}
