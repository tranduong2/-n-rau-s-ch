const BASE_URL = "http://192.168.1.14:3000"; // IP Wemos/Server bạn

export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/products`);
  return res.json();
};