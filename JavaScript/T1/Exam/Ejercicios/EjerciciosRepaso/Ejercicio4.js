function LogAnalyzer() {
    let lines = [
        "INFO: Start",
        "WARN: Low memory",
        "INFO: Running",
        "ERROR: Crash",
        "ERROR: Crashh"
    ];``
    let addLine = (str) => {
        lines.push(str);
        return lines;

    };
    let report = () => {
        let copiaLines = lines.map((line) => {
            return line;
        });
        return copiaLines.reduce((contador, line) => {
            if (line.includes("INFO")) {
                contador.INFO++;
            } else if (line.includes("ERROR")) {
                contador.ERROR++;
            } else if (line.includes("WARN")) {
                contador.WARN++;
            }
            return contador;
        }, {INFO: 0, WARN: 0, ERROR: 0}); //esto es lo que me retorna, el contador.
    };
    let findFirst = (level) => {
        return lines.find((line) => {return line.includes(level)})
    };
    return {
        addLine,
        report,
        findFirst,
    }
}
const logAnalyzer = new LogAnalyzer();
console.log(logAnalyzer.addLine("INFO: Pause"));
console.log(logAnalyzer.report());
console.log(logAnalyzer.findFirst("ERROR"));