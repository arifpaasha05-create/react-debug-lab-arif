function Profile({ name, city, age }) {
return (
<div className="card">
<h3>{name}</h3>
<p>City: {city}</p>
<p>Age: {age}</p>
<p>Next year: {age + 1}</p>
</div>
);
}
function App() {
const priya = { name: "Priya", city: "Bengaluru", age: 22};
return (
<div>
<Profile name={priya.name} city={priya.city} age={priya.age} />
<Profile name="Rahul" city="Hyderabad" age={21} />
</div>
);
}
export default App;