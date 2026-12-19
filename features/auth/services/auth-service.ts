import { authClient } from "@/lib/auth-client";
import { isPhoneNumber, type SignInFields, type SignUpFields } from "../types/auth-fields";
import { submitPhoneSignIn } from "./phone-sign-in-action";

export function submitSignIn(data: SignInFields) {
  if (isPhoneNumber(data.identifier)) {
    return submitPhoneSignIn(data.identifier, data.password);
  }

  return authClient.signIn.email({
    email: data.identifier,
    password: data.password,
  });
}

export function submitSignUp(data: SignUpFields) {
  return authClient.signUp.email({
    email: data.email,
    password: data.password,
    name: `${data.firstName} ${data.lastName}`,
    phoneNo: data.phoneNo,
  });
}
