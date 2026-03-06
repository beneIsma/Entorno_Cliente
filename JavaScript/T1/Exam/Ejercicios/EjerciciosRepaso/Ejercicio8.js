function TicketDesk() {
    let tickets = [
        { id: 1, title: "Printer error",   priority: "high",   open: true  },
        { id: 2, title: "Login fails",     priority: "medium", open: false },
        { id: 3, title: "Slow network",    priority: "high",   open: false  },
        { id: 4, title: "Keyboard broken", priority: "low",    open: true  }
    ];
    let autoejecutable = (() => {
        return "Soy autoejecutable";
    })();
    let addTicket = (title, priority, open) => {
        tickets.push({id: tickets.length+1,title: title,priority: priority, open: open});
        return tickets;
    };
    let closeTicket = (id) => {
        let mensaje = "Ticket no encontrado";
        let ticket = null;
        let existe = () => {
            let existe = false;
            let cont = 0;
            while(!existe && cont < tickets.length){
                if (id === tickets[cont].id){
                    existe = true
                    ticket = tickets[cont]
                }
                cont++;
            }
            return existe;
        }
        if (existe()) {
            let copia = tickets.map(ticket => {return ticket});
            for (let copiaElement of copia) {
                if (copiaElement.id === id) {
                    copiaElement.open = false;
                }
            }
            return copia;
        }else {
            return mensaje;
        }
    };
    let filterOpen = () => {
        return tickets.filter(ticket => ticket.open);
    }
    let hasHighPriorityOpen = () => {
        return tickets.some(ticket => ticket.open && ticket.priority === "high")
    }
    let findById = (id) => {
        return tickets.find(ticket => ticket.id === id)
    }
    let summary = (typePriority) => {
        let resumen = tickets.reduce((contador, ticket) => {
            if (ticket.priority === "high") {
                contador.HIGH++;
            }else if (ticket.priority === "medium") {
                contador.MEDIUM++;
            }else if (ticket.priority === "low") {
                contador.LOW++;
            }
            return contador;
        },{HIGH: 0,MEDIUM: 0,LOW: 0});
        if (typePriority) {
            return resumen[typePriority.toUpperCase()];
        }
        return resumen;
    }
    return {
        addTicket,
        closeTicket,
        filterOpen,
        hasHighPriorityOpen,
        findById,
        summary,
        autoejecutable
    }
}

const gestor = new TicketDesk();
console.log(gestor.addTicket("Isma","low",true));
console.log(gestor.closeTicket(5));
console.log(gestor.filterOpen());
console.log(gestor.hasHighPriorityOpen());
console.log(gestor.findById(1));
console.log(gestor.summary("high"));
console.log(gestor.autoejecutable);