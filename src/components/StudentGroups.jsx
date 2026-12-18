const students = [
  {id: 1, name: "Alice", grade: "A"},   
  {id: 2, name: "Bob", grade: "B"},
  {id: 3, name: "Charlie", grade: "A"},
  {id: 4, name: "David", grade: "C"},
];

function StudentGroups() {
    const grouped = students.reduce((groups, student) => {
        if (!groups[student.grade]){
            groups[student.grade] = [];
        }
        groups[student.grade].push(student.name);
        return groups;
    }, {});
    return (
        <div>
            {Object.keys(grouped).map((grade) => (
                <div key={grade}>
                    <h3>Grade {grade}</h3>
                    <ul>
                        {grouped[grade].map((name) => (
                            <li key={name}>{name}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
export default StudentGroups;
