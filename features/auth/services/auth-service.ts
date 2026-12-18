import { authClient } from "@/lib/auth-client";
import type { SignInFields, SignUpFields } from "../types/auth-fields";

export function submitSignIn(data: SignInFields) {
  if (data.identifier.includes("@")) {
    return authClient.signIn.email({
      email: data.identifier,
      password: data.password,
    });
  }

  return authClient.signIn.username({
    username: data.identifier,
    password: data.password,
  });
}

export function submitSignUp(data: SignUpFields) {
  return authClient.signUp.email({
    email: data.email,
    password: data.password,
    name: `${data.firstName} ${data.lastName}`,
    username: data.username || undefined,
    phoneNo: data.phoneNo,
    businessName: data.businessName,
  });
}
