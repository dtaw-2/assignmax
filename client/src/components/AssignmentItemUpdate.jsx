export default async function AssignmentItemUpdate({ id, values }) {
        const res = await fetch(`/api/updateAssignment/${id}`, {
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
