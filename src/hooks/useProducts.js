import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3001/products";

export default function useProducts(search, status) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    axios.get(API_URL)
      .then(res => {
        let data = res.data;

        if (search) {
          data = data.filter(p =>
            p.name.toLowerCase().includes(search.toLowerCase())
          );
        }

        if (status !== "All") {
          data = data.filter(p => p.status === status);
        }

        setProducts(data);
      })
      .finally(() => setLoading(false));
  }, [search, status]);

  return { products, loading };
}
