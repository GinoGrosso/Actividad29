import React from 'react';

function MiComponente({ nombre, children }) {
  return (
    <>
      <p>
        Hola {nombre}. {children}
      </p>
    </>
  );
}

function App() {
  const nombre = "Juan";

  return (
    <div>
      <MiComponente nombre={nombre}></MiComponente>
    </div>
  );
}

export default App;