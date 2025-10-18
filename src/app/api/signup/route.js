export async function POST(request) {
  console.log(request.json());
  const data = await request.json();
  return new Response(
    JSON.stringify({
      message: data,
    })
  );
}
