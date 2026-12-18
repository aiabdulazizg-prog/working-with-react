const menu = [
  { category: "Fruits", items: ["Apples", "Bananas", "Oranges"] },
  { category: "Vegetables", items: ["Carrots", "Spinach"] },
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
