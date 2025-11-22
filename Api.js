import axios from "axios";

export const API = "http://127.0.0.1:3000/api/books";

export const getBooks = () => axios.get(API);
