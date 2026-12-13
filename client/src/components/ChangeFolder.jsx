export default async function ChangeFolder ({ id, values }) {
        const res = await fetch(`/api/updateFolder/${id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(values)
        });
        const data = await res.json();

        if (!res.ok) {
          console.log(data.error);
          return;
        }
  return data;
}
