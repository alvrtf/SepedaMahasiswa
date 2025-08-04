class Student {
    constructor(name, nim, department, year) {
        this.name = name;
        this.nim = nim;
        this.department = department;
        this.year = year;
    }

    introduce() {
        console.log(`Halo, saya ${this.name}, mahasiswa ${this.department}, angkatan ${this.year}.`);
    }

    isSenior() {
        return this.year < 2025;
    }
}

let mhs1 = new Student("Fathir", "123456789", "Rekayasa Perangkat Lunak", 2029);
mhs1.introduce();
console.log(mhs1.isSenior());
