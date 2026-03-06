function EventManager() {
    let events = [
        { id: 1, title: "Sprint Planning", day: "Mon", active: true },
        { id: 2, title: "Demo",            day: "Fri", active: false },
        { id: 3, title: "Retrospective",   day: "Fri", active: true }
    ];
    let addEvent = (title, day, active) => {
        events.push({id:events.length+1, title: title, day: day, active: active});
        return events;
    };
    let findByTitle = (title) => {
        return events.find((evento) => {
            return evento.title === title;
        });
    };
    let filterByDay = (day) => {
        return events.filter((evento) => {return evento.day === day;});
    };
    let reverseView = () => {
        let copiaArray = events.map((evento) => {
            return evento;
        })
        return copiaArray.reverse();
    };
    let mostrarEventos = () => {
        return events;
    };
    let replaceAt = (index, newEvent) => {
        return events.with(index,{
            id: index+1,
            title: newEvent.title,
            day: newEvent.day,
            active: newEvent.active
        });
    };
    return {
        addEvent,
        findByTitle,
        filterByDay,
        reverseView,
        mostrarEventos,
        replaceAt,
    }
}

const eventManager = new EventManager();
console.log(eventManager.addEvent("Bene test","Fri", false));
console.log(eventManager.findByTitle("Demo"));
console.log(eventManager.filterByDay("Mon"));
console.log(eventManager.reverseView());
console.log(eventManager.mostrarEventos());
console.log("with");
console.log(eventManager.replaceAt(1,{title: "Simpson",day: "Thu",active: true}));
