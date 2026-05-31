// 
// const name = "Wincarlinn";

// function App() {
//   return (
//     <div>
//       <h1>Hello {name}</h1>
//     </div>
//   );
// }

// export default App;

// function Header() {
//   return (
//     <header>
//       <h2>Ini Header</h2>
//     </header>
//   );
// }

// export default Header;


// import Header from "./header";

// function App() {
//   return (
//     <div>
//       <header />
//       <p>Konten utama aplikasi</p>
//     </di
// v>
//   );
// }

// export default App;

// import Profile from "./Profile"; // P harus kapital

// function App() {
//   return (
//     <div>
//       <Profile name="Wincarlinn" role="Frontend Developer" />
//     </div>
//   );
// }

// export default App;

// import {useState} from "react";
// function App() {
//   const [count, setCount] = useState(0);
//   return (
//     <div>
//       <p> Nilai Counter: {count}</p>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//     </div>
//   );
// }

// export default App;

// import {useState} from "react";
// function App() {
//   const [count, setCount] = useState(0);
//   const [name, setName] = useState("Wincarlinn");
//   return (
//     <div>
//       <p> Nilai Counter: {count}</p>
//       <button onClick={() => setCount(count + 1)}>Increment</button>
//       <button onClick={() => setCount(count - 1)}>Kurangi</button>

//       <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
//       <p> Nama: {name}</p>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";

function App() {
  const [activities, setActivities] = useState([
    "belajar react",
    "nonton drakor",
    "membaca buku",
    "main gitar"
  ]);

  const [showList, setShowList] = useState(true);
  return (
    <div>
      <h3>Daftar Kegiatan</h3>
      
     
      <button onClick={() => setShowList(!showList)}>
        {showList ? "Sembunyikan" : "Tampilkan"}
      </button>

      {showList && (
        <ul>
          {activities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}

      {activities.length === 0 ? (
        <p>Tidak ada kegiatan</p>
      ) : (
        <p>Jumlah aktivitas: {activities.length}</p>
      )}
    </div>
  );
}

export default App;