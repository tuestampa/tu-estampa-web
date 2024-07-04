import { sleep } from "@/modules/shared/util/sleep";
//import axios from "@/modules/shared/components/axios";
import { AddressFormSchema } from "../zod-schemas/address-schemas";

export async function createAddress(data: AddressFormSchema) {
  await sleep(300);
}
