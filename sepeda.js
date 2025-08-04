function Sepeda(merk, gear, warna) {
    this.merk = merk;
    this.gear = gear;
    this.warna = warna;

    this.start = function() {
        console.log("Sepeda mulai dikayuh.");
    };

    this.brake = function() {
        console.log("Sepeda mengerem.");
    };
}

// Membuat objek baru dari constructor function 
let sepeda1 = new Sepeda("Polygon", 21, "Merah");

console.log(sepeda1.merk);
console.log(sepeda1.warna);

sepeda1.start();
sepeda1.brake();
