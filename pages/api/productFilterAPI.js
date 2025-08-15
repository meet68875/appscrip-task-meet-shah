const API = 'https://fakestoreapi.com';

export async function fetchProducts() {
  const res = await fetch(`${API}/products`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${API}/products/categories`);
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}