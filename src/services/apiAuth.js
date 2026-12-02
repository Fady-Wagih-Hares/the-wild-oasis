import { supabase } from "./supabase";
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
export async function signUp({ fullName, email, password }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
    },
  });

  if (error) {
    console.log(error);
    throw new Error(
      error.message || "SignUp Failed Please Check Your Email Or Password!",
    );
  }
  return data;
}

export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.log(error);
    throw new Error(
      error.message || "Login Failed Please Check Your Name Or Password!",
    );
  }
  return data;
}
// load the user from supabase ==> when reload the pages after number of days u need to refetch the user again from subapase

// check user still exist of still authenticated
export async function getCurrentUser() {
  // check if there an active session ==> get the data from local storage
  const { data: session } = await supabase.auth.getSession();
  // there is no current user
  if (!session.session) return null;
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    // console.log(error);
    throw new Error(error.message);
  }
  // we interested the user itself
  return data?.user;
}

export async function logOut() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    // console.log(error);
    throw new Error(error.message);
  }
}

export async function updateCurrentUser({ password, fullName, avatar }) {
  // 1.Update Password or fullName
  // automatically know which user is logged in
  let updateData;
  if (password) updateData = { password };

  if (fullName) updateData = { data: { fullName } };
  const { data, error } = await supabase.auth.updateUser(updateData);
  if (error) {
    // console.log(error);
    throw new Error(error.message);
  }
  if (!avatar) return data;
  // 2.Upload The Avatar Image
  const fileName = `avatar-${data.user.id}-${Math.random()}`;
  const { error: avatarError } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar);
  if (avatarError) {
    throw new Error(avatarError.message);
  }
  // 3.Update the avatar in user itself
  const { data: updatedUser, error: updatedError } =
    await supabase.auth.updateUser({
      data: {
        avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
      },
    });
  if (updatedError) {
    throw new Error(updatedError.message);
  }
  return updatedUser;
}
