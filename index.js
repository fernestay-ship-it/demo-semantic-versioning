function saludar(nombre) {
  if (!nombre) return "Hola, desconocido!";
  return `Hola, ${nombre}!`;
}
function despedir(nombre) {
    return `Chao, ${nombre || "desconocido"}!`;
}

console.log(saludar("estudiante"));
console.log(despedir("estudiante"));