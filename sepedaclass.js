class sepeda {
    constructor(merk,gear,warna) {
        this.name = merk;
        this.model = gear;
        this.color = warna;
    }

    start(){
        console.log(`${this.name} dikayuh`);
    }

    drive() {
        console.log(`${this.name} berjalan`);
    }
}

let sepeda1 = new sepeda("Polygon", 2021, "Blue");
sepeda1.start();