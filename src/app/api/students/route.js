import users from "@/app/users";

export async function GET(request) {
  if (users.length == 0) {
    return new Response(
      JSON.stringify({
        message: "No users found",
      })
    );
  } else {
    return new Response({
      data: users,
    });
  }
}
