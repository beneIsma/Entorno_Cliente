function SensorMonitor() {
    this.readings = [22, 23, 25, 30, 28, 26]; // ºC
}

SensorMonitor.prototype.addReading = function (value) {
    this.readings.push(value);
}
SensorMonitor.prototype.average = function () {
    let total = this.readings.reduce((cont,lectura) => {
        return cont + lectura;
        //Cont empieza en 0 (porque se lo diste como valor inicial)
        // y en cada vuelta se reemplaza con el resultado de la suma cont + lectura.
    },0);
    return `"Media: ${(total / this.readings.length).toFixed(2)}`;
}

SensorMonitor.prototype.anyOver = function (limit) {
    return this.readings.some(lectura => lectura >= limit);
}

SensorMonitor.prototype.allWithin = function (min, max) {
    return this.readings.every(lectura => lectura >= min && lectura <= max);
}

SensorMonitor.prototype.reverseView = function () {
    return this.readings.map(lectura => {return lectura}).reverse();
}

SensorMonitor.prototype.normalize = function (offset) {
    return this.readings.map(lectura => {return lectura + offset});
}
const gestor = new SensorMonitor();
gestor.addReading(31);
console.log(gestor);
console.log(gestor.average());
console.log(gestor.anyOver(31));
console.log(gestor.allWithin(22,31));
console.log(gestor.reverseView());
console.log(gestor);
console.log(gestor.normalize(2));




function SensorMonitor2() {
    let readings = [22, 23, 25, 30, 28, 26]; // ºC

    let addReading = (value) => {
        readings.push(value);
        return readings;
    }
    let average = () => {
        let total = readings.reduce((contador, lectura) => {return contador+lectura},0);
        return `Media: ${(total / readings.length).toFixed(2)}`;
    }
    let anyOver = (limit) => {
        return readings.some(lectura => lectura >= limit);
    }
    let allWithin = (min, max) => {
        return readings.every(lectura => lectura >= min && lectura <= max);
    }
    let reverseView = () => {
        return readings.map(lectura => {return lectura}).reverse();
    }
    let normalize = (offset) => {
        return readings.map(lectura => {return lectura + offset});
    }
    return {
        addReading,
        average,
        anyOver,
        allWithin,
        reverseView,
        normalize
    }
}

const gestor2 = new SensorMonitor2();
console.log(gestor2.addReading(31));
console.log(gestor2.average());
console.log(gestor2.anyOver(32));
console.log(gestor2.allWithin(25,31));
console.log(gestor2.reverseView());
console.log(gestor2.normalize(2));
