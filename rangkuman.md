# 🚀 Meet 13 — Advanced TypeScript

Materi ini membahas **Advanced TypeScript Types** dengan pendekatan praktis + challenge + jawaban.

---

## 📚 Topics

- Generic Type & Interface
- Generic Constraints
- Mapped Types (Utility Types)
- Conditional Types
- ReturnType, Parameters, Awaited

---

# 1. 🔹 Generic Type & Interface

## 🧠 Konsep

Generic memungkinkan kita membuat type yang fleksibel & reusable.

```ts
function identity<T>(value: T): T {
  return value;
}
```

## 📦 Contoh Use Case

```ts
interface ApiResponse<T> {
  data: T;
  status: number;
}
```

---

## ✅ Challenge

Buat function:

```ts
wrapInArray(5); // [5]
wrapInArray('hi'); // ["hi"]
```

### ✔️ Jawaban

```ts
function wrapInArray<T>(value: T): T[] {
  return [value];
}
```

---

# 2. 🔹 Generic Constraints

## 🧠 Konsep

Membatasi generic agar hanya menerima tipe tertentu.

```ts
function getLength<T extends { length: number }>(item: T) {
  return item.length;
}
```

---

## ✅ Challenge

Buat function:

- hanya menerima array
- return element pertama

### ✔️ Jawaban

```ts
function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}
```

---

# 3. 🔹 Mapped Types (Utility Types)

## 🧠 Konsep

Mengubah struktur type dengan cepat.

```ts
type User = {
  id: number;
  name: string;
  email: string;
};
```

### Utility Types:

- `Partial<T>`
- `Required<T>`
- `Readonly<T>`
- `Pick<T, K>`
- `Omit<T, K>`
- `Record<K, T>`

---

## ✅ Challenge

```ts
type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};
```

### ✔️ Jawaban

```ts
type ProductCreate = Omit<Product, 'id'>;

type ProductUpdate = Partial<Product>;

type ProductPreview = Pick<Product, 'id' | 'name'>;
```

---

# 4. 🔹 Conditional Types

## 🧠 Konsep

Type dengan logika IF ELSE.

```ts
type IsString<T> = T extends string ? true : false;
```

---

## ✅ Challenge

Buat:

```ts
type IsArray<T>
```

### ✔️ Jawaban

```ts
type IsArray<T> = T extends any[] ? true : false;
```

---

# 5. 🔹 ReturnType, Parameters, Awaited

## 🧠 Konsep

Utility untuk mengambil type dari function.

---

### 🔸 ReturnType

```ts
function getUser() {
  return { id: 1, name: 'Audy' };
}

type User = ReturnType<typeof getUser>;
```

---

### 🔸 Parameters

```ts
function login(email: string, password: string) {}

type LoginParams = Parameters<typeof login>;
```

---

### 🔸 Awaited

```ts
async function fetchData() {
  return { data: 'ok' };
}

type Result = Awaited<ReturnType<typeof fetchData>>;
```

---

## ✅ Challenge

```ts
async function getPosts() {
  return [{ id: 1, title: 'Hello' }];
}
```

### ✔️ Jawaban

```ts
type Posts = Awaited<ReturnType<typeof getPosts>>;

type Post = Posts[number];
```

---

# 🎯 Final Challenge — Combine All

## 🧠 Goal

Buat reusable API helper dengan generic.

---

### ✔️ Jawaban

```ts
async function fetchApi<T>(url: string): Promise<T> {
  const res = await fetch(url);
  return res.json();
}
```

---

### 🔸 Usage

```ts
type Post = { id: number; title: string };

const posts = await fetchApi<Post[]>('/posts');
```

---

### 🔸 Bonus: ApiResponse

```ts
type ApiResponse<T> = {
  data: T;
  status: number;
};
```

---

### 🔸 Combine dengan Awaited

```ts
type PostsResponse = Awaited<ReturnType<typeof fetchApi<ApiResponse<Post[]>>>>;
```

---

# 💡 Tips

- Fokus ke **real use case (API, form, state)**
- Gunakan TypeScript untuk bantu **hindari bug**
- Biasakan baca error TypeScript → itu insight penting

---

# 🧪 Next Step

- Integrasi dengan React (React Query / Zustand)
- Type-safe API layer
- Advanced patterns (infer, distributive conditional types)

---

🔥 Happy coding!
