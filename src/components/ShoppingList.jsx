const shoppingList = ["Milk", "Eggs", "Bread", "Butter"];
function ShoppingList() {
  return (
    <ul>
      {shoppingList.map((item, index) => (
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