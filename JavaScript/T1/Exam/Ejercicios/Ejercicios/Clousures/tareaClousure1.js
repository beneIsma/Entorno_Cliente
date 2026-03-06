function TareaManager() {
    let items = [
        {id: 1, title: "Tarea 1", done: true, priority: "high"},
        {id: 2, title: "Tarea 2", done: true, priority: "medium"},
        {id: 3, title: "Tarea 3", done: false, priority: "low"},
        {id: 4, title: "Tarea 4", done: true, priority: "high"},
    ]
    const addTarea = (title, priority) => {
        cont = items.length;
        ++cont;
        items.push({id: cont, title: title, done: false, priority: priority});
        return items;
    }
    const toggleDone = (id) => {
        items.map((items) => {
            if (items.id === id) {
                items.done = !items.done;
            }
        })
        return items;
    }
    const filterTarea = (done) => {
        const arrayDone = [];
        items.filter((item) => {
            if(done === item.done) {
                arrayDone.push(item);
            }
        })
        return arrayDone;
    }
    const hayPrioridadAlta = () =>{
        let prioridad = false;
        items.some((item) => {
            if (item.priority === "high") {
                prioridad = true;
            }
        })
        return prioridad;
    };
    const findById = (id) => {
        let existe = false;
        let cont = 1;
        let tarea = "";
        while(!existe && cont <= items.length) {
            if(id === items[cont].id) {
                existe = true;
                tarea = items[cont];
            }
        }return tarea;
    };
    return {
        addTarea,
        toggleDone,
        filterTarea,
        hayPrioridadAlta,
        findById,
    }
};

const Tarea = TareaManager();
console.log(Tarea.addTarea("Tarea 5","low"));
console.log(Tarea.toggleDone(2));
console.log(Tarea.filterTarea(false));
console.log(Tarea.hayPrioridadAlta());
console.log(Tarea.findById(2));

