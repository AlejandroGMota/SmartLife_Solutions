// Carrito guardado en localStorage con la clave "Cart".
// Cada renglón: { item, IdItem, Cant, Precio }.

export const CART_KEY = 'Cart';

export function leerCarrito(storage = window.localStorage) {
  try {
    const guardado = JSON.parse(storage.getItem(CART_KEY));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

// Devuelve un carrito nuevo (no modifica el que recibe): suma 1 si el
// producto ya está, o agrega un renglón con cantidad 1.
export function agregarAlCarrito(carrito, product) {
  const existe = carrito.some((renglon) => renglon.IdItem === product.id);
  if (existe) {
    return carrito.map((renglon) =>
      renglon.IdItem === product.id ? { ...renglon, Cant: renglon.Cant + 1 } : renglon
    );
  }
  return [...carrito, { item: product.name, IdItem: product.id, Cant: 1, Precio: product.price }];
}

export function totalCarrito(carrito) {
  return carrito.reduce((suma, renglon) => suma + renglon.Cant * renglon.Precio, 0);
}
