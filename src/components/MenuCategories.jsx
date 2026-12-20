const menu = [
  { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
  { category: "Vegetables", items: ["Carrot", "Spinach"] },
];

function MenuCategories() {
  return (
    <div>
        {menu.map((section) => (
            <div key={section.category}>
                <h3>{section.category}</h3>
                <ul>
                    {section.items.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>
        ))}
    </div>
  );
}
export default MenuCategories;
