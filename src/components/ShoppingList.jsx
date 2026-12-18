const ShoppingList = ["Milk", "Eggs", "Bread", "Butter"];
function ShoppingListComponent() {
  return (
    <ul>
      {ShoppingList.map((item, index) => (
        <li 
        key={item}
        style={{
            textDecoration: item === "Eggs" ? "line-through" : "none",
        }}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
export default ShoppingList;