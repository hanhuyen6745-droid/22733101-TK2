const API_URL = 'https://68cccd58da4697a7f3039994.mockapi.io/api/uyen/Product';

export const shoeService = {
  getAllShoes: async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    return { data, status: res.status };
  },

  addShoe: async (shoeData) => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shoeData),
    });
    const data = await res.json();
    return { data, status: res.status };
  },

  updateShoe: async (id, shoeData) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(shoeData),
    });
    const data = await res.json();
    return { data, status: res.status };
  },

  deleteShoe: async (id) => {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    return { status: res.status };
  },
};
