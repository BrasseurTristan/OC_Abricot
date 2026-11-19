"use server";

export async function updateAccount(formData: FormData) {
  const data = {
    lastName: formData.get("lastName"),
    firstName: formData.get("firstName"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  void data;
}
