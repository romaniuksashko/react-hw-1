import './App.css';

const name = "Oleksandr";
const src = "https://wibc.com/wp-content/uploads/sites/99/2025/08/17545850965662.jpg?w=717&strip=all&quality=80";
const alt = "City image";
const siteObject = { name: "Google Earth", url: "https://earth.google.com/web/" };
const num1 = 7;
const num2 = 23;
const colors = ["Червоний", "Синій", "Зелений", "Жовтий", "Білий"];

function App() {
  return (
    <>
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={src} alt={alt} />
      <a href={siteObject.url}>{siteObject.name}</a>
      <p>{num1 + num2}</p>
      <ul>{
        colors.map((item) => <li><p>{item}</p></li>)
      }</ul>
    </>
  );
}

export default App;