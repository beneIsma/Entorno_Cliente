let jugadores = [
    {id: 1, name: "Ana", score: 12, active: true},
    {id: 2, name: "Luis", score: 2, active: false},
    {id: 3, name: "Sandra", score: 10, active: false},
    {id: 4, name: "Emma", score: 15, active: true},
]

function gestionEquipo() {
    const addScore = (name, aumento) => {
        jugadores.find((jugador) => {
            if (jugador.name === name) {
                jugador.score += aumento;
            }
        });
        return jugadores;
    }
    const top = () => {
        return jugadores.reduce((contador,jugador) => {
            let score = 0;
            let namePlayer = "";
            if (jugador.score > score){
                score = jugador.score;
                namePlayer = jugador.name;
            }
            return {nombre: namePlayer, score: score};
        },0);
    }
    const activarJugadores = (minScore) => {
        jugadores.every((jugador) => {
            jugador.active = jugador.score >= minScore //Esto devuelve true/false.
            //Si encuentra algún elemento que no cumpla la condición
            //devuelve false y deja de iterar, por eso retornamos true.
               return true;
        });
        return jugadores;
    }
    const findPlayer = (name) => {
        return jugadores.some((jugador) => {
            return jugador.name === name;
        });
    }
    return {
        addScore,
        top,
        activarJugadores,
        findPlayer,
    }
}

const gestion = gestionEquipo();
console.log(gestion.addScore("Ana", 2));
console.log(`Score mas alto : ${gestion.top().nombre},${gestion.top().score}`);
console.log(gestion.activarJugadores(10));
console.log(gestion.findPlayer("Sandra"));