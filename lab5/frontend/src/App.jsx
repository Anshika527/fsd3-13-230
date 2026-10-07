const Hello = () => {
  return <h2>Welcome to React 19</h2>;
};

const Book = () => {
  return (
    <>
      <h1 className="text-red-600 text-3xl">Let's React</h1>
      <h1>Book Name:DSA</h1>
      <h2>Price:599</h2>
    </>
  );
};

export default function App() {
  return (
    <>
      <h1 className="text-4xl text-center bg-gray-600 text-white my-2 p-2">
        Hello React
      </h1>
      <Hello />
      <Book />
    </>
  );
}
