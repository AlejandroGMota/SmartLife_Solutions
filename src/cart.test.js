import { render, screen, fireEvent, within } from '@testing-library/react';
import MainPageComp from './MainPageComp';
import { agregarAlCarrito, leerCarrito, totalCarrito } from './cart';

jest.mock('react-responsive-carousel', () => ({ Carousel: () => null }));

beforeEach(() => localStorage.clear());

const funda = { id: 1, name: 'Funda', price: 120 };
const mica = { id: 11, name: 'Mica', price: 45 };

test('agregarAlCarrito suma al renglón existente sin modificar el original', () => {
  const uno = agregarAlCarrito([], funda);
  const dos = agregarAlCarrito(uno, funda);
  const tres = agregarAlCarrito(dos, mica);
  expect(uno).toEqual([{ item: 'Funda', IdItem: 1, Cant: 1, Precio: 120 }]);
  expect(dos[0].Cant).toBe(2);
  expect(tres).toHaveLength(2);
  expect(totalCarrito(tres)).toBe(285);
});

test('leerCarrito tolera un valor dañado', () => {
  localStorage.setItem('Cart', '{roto');
  expect(leerCarrito()).toEqual([]);
  localStorage.setItem('Cart', '{"a":1}');
  expect(leerCarrito()).toEqual([]);
});

test('con el carrito abierto, agregar el mismo producto actualiza cantidad y total', () => {
  render(<MainPageComp />);
  const fundas = screen.getByRole('heading', { name: 'Fundas' }).parentElement;
  const botones = within(fundas).getAllByRole('button', { name: /Agregar al carrito/ });

  fireEvent.click(botones[0]);
  fireEvent.click(screen.getByText('1').parentElement); // abre el carrito
  expect(screen.getByText(/Quantity: 1/)).toBeInTheDocument();

  fireEvent.click(botones[0]);
  expect(screen.getByText(/Quantity: 2/)).toBeInTheDocument();
  expect(screen.getByText('Total: $240')).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem('Cart'))[0].Cant).toBe(2);
});

test('el carrito guardado se carga al abrir la página', () => {
  localStorage.setItem('Cart', JSON.stringify([{ item: 'Mica', IdItem: 11, Cant: 3, Precio: 45 }]));
  render(<MainPageComp />);
  fireEvent.click(screen.getByText('1').parentElement);
  expect(screen.getByText('Total: $135')).toBeInTheDocument();
});
