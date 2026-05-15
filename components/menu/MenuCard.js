import Card from "@/components/ui/Card";

export default function MenuCard({ item }) {
  return (
    <Card>
      {/* Antigravity: build the final menu card UI here. */}
      <h3>{item?.name || "Menu item placeholder"}</h3>
      <p>{item?.description || "Menu card placeholder."}</p>
    </Card>
  );
}
