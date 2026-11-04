function You({ name, email, age }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-6 border border-slate-100 flex flex-col gap-1">
      <h1 className="text-xl font-bold text-slate-900">{name}</h1>
      <p className="text-sm text-slate-500">{email}</p>
      <p className="text-sm font-medium text-slate-700">Age: {age}</p>
    </div>
  );
}

const Friend = ({ name, email, age }) => {
  return (
    <div className="bg-white shadow-sm hover:shadow-md transition-shadow rounded-xl p-5 border border-slate-100 flex flex-col gap-1">
      <h1 className="text-lg font-semibold text-slate-800">{name}</h1>
      <p className="text-xs text-slate-500">{email}</p>
      <p className="text-xs font-medium text-slate-600">Age: {age}</p>
    </div>
  );
};

export default function App() {
  const myself = {
    name: "Anshika",
    email: "anshika@gamil.com",
    age: 19,
  };
  const friend1 = {
    name: "angel",
    email: "angel@gmail.com",
    age: 19,
  };
  const friend2 = {
    name: "ananya",
    email: "ananya@gamil.com",
    age: 19,
  };
  const friend3 = {
    name: "palak",
    email: "palak@gamil.com",
    age: 20,
  };
  const friends = [
    {
      name: "mahi",
      age: 19,
      email: "mahi@gmail.com",
    },
    {
      name: "Rahul",
      age: 20,
      email: "rahul@gmail.com",
    },
    {
      name: "Priya",
      age: 19,
      email: "priya@gmail.com",
    },
    {
      name: "Aman",
      age: 21,
      email: "aman@gmail.com",
    },
    {
      name: "Sneha",
      age: 20,
      email: "sneha@gmail.com",
    },
    {
      name: "Karan",
      age: 19,
      email: "karan@gmail.com",
    },
    {
      name: "Neha",
      age: 20,
      email: "neha@gmail.com",
    },
    {
      name: "Rohit",
      age: 21,
      email: "rohit@gmail.com",
    },
    {
      name: "Simran",
      age: 19,
      email: "simran@gmail.com",
    },
    {
      name: "Aditya",
      age: 20,
      email: "aditya@gmail.com",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-6">
          My self
        </h1>
        <div className="mb-10 max-w-md">
          <You {...myself} />
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-4">
          My friends are:
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <Friend {...friend1} />
          <Friend {...friend2} />
          <Friend {...friend3} />
          <Friend {...friends[3]} />
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-4">All Friends</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {friends.map((item, index) => (
            <Friend key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
