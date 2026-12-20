const shoppingList = ["Milk", "Eggs", "Bread", "Cheese", "Butter"];

function ShoppingList() {
  return (
    <ul>
      {shoppingList.map((item) => (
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