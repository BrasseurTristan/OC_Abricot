"use server";

export async function login(formData: FormData) {
  const credentials = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  void credentials;
}
