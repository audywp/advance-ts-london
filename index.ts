// Generic Type

interface IAboutMe<TAge> {
  name: string;
  age: TAge;
}

// const audy: IAboutMe<number> = {
//   name: 'audy',
//   age: 20,
// };

// function mesinKopi<TJenisKopi>(jenisKopi: TJenisKopi, jenisAir) {
//   return 'hallo selamat malam';
// }

function mesinKopi<TJumlahAir, TJenisAir extends { name: string }>(
  jumlahAir: TJumlahAir,
  jenisKopi: string,
  jenisAir: TJenisAir,
) {
  return {
    jumlahAir,
    jenisKopi,
    jenisAir,
  };
}

mesinKopi(27, 'susu', { name: 'Ade' });

// mesinKopi<string>('Robusta', 'susu');

// buat mesin kopi menerima 3 parameter, paramater pertama generic type buat menerima jumlah air yang di masukan, ("27 mili liter" / 27)
// parameter kedua nya string jeniskopinya,
// paramater ketiga nya generic type jenisAir, string / boolean

// Pick, Omit, Partial, Required, Readonly

interface IUser {
  readonly name: string;
  age: number;
  kriteria: { tinggi: string; beratBadan: string };
  isMaried: boolean;
}

// Pick
type TAudy = Pick<IUser, 'name' | 'age'>;
// Omit
type TJohn = Omit<IUser, 'name' | 'kriteria'>;
// Partial
type TDerrick = Partial<IUser>;
// Required
type TCarl = Required<TDerrick>;
// Readonly
type TJessica = Readonly<IUser>;

const Jessica: TJessica = {
  name: 'jessica',
  age: 18,
  kriteria: { tinggi: '176 cm', beratBadan: '40 lbs' },
  isMaried: false,
};

Jessica.age = 40;

const myUser: TDerrick = {
  name: 'derrick',
  age: 16,
};

const audy: TAudy = { name: 'audy', age: 20 };
const john: TJohn = { age: 20, isMaried: false };

type THewan = Record<'name' | 'jumlahKaki' | 'habitat' | 'suara', string | number | Function>;
// Record
const kucing: THewan = {
  name: 'kucing',
  jumlahKaki: 4,
  habitat: 'darat',
  suara: () => {
    return 'ngeong';
  },
};

//
type TUser = {
  username: string;
  email: string;
  password: string;
  saldo: number;
  address?: string;
  hobby: string[];
  fullName: string;
};
// 1. Ada case dimana aku ingin membuat type, tapi gak boleh keliatan passwordnya. terus hanya menampilkan full name, dan email.
type TUserPublik = Pick<TUser, 'fullName' | 'email'>; // goodjob
type TUserPublic = Pick<TUser, 'username' | 'email'>;

// 2. buat type, dimana address nya boleh kosong / tidak diisi.

// 3. buat type admin User, dimana dia menginherit semua isi TUser, lalu tambahkan isAdmin sebagai boolean, hasil akhirnya harus jadi (bisa gunakan extends)
// hasil case nomor 3
// type TUserAdmin = {
//   username: string;
//   email: string;
//   password: string;
//   saldo: number;
//   address: string;
//   hobby: string[];
//   fullName: string;
//   isAdmin: boolean;
// };

interface IUserAdmin extends TUser {
  isAdmin: boolean;
}

type TUserAdmin = {
  isAdmin: boolean;
} & TUser;

// Conditional Type

type IPayment<TJenisPay> = TJenisPay extends 'gopay'
  ? {
      name: 'Gopay';
      id: number;
    }
  : {
      name: string;
      id: string;
    };

const Payment: IPayment<'qris'> = {
  name: 'qris',
  id: '456',
};

// ReturnType, Paramater, Awaited

function mesinCuci(beratBaju: string, jenisSabun: string): string {
  return `Baju yang di cuci seberat ${beratBaju}, dengan sabun ${jenisSabun}`;
}

type ReturnMesinCuci = ReturnType<typeof mesinCuci>;

const dataUser = () => {
  return new Promise<{ name: string }>((resolve) => {
    setTimeout(() => {
      resolve({ name: 'audy' });
    }, 2000);
  });
};

// Awaited
type TUserData = Awaited<ReturnType<typeof getUserData>> | null;

let responseData: TUserData = null;

async function getUserData() {
  const response = await dataUser();

  responseData = response;

  return response;
}
