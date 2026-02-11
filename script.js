const diakok = [
    { nev: "Anna", tantargy: "Matematika", jegy: 5 },
  { nev: "Anna", tantargy: "Magyar", jegy: 4 },
  { nev: "Bence", tantargy: "Matematika", jegy: 3 },
  { nev: "Bence", tantargy: "Angol", jegy: 5 },
  { nev: "Csilla", tantargy: "Informatika", jegy: 5 },
  { nev: "Csilla", tantargy: "Matematika", jegy: 4 }

]
function noveles(){
    const noveltdiakok = diakok.map(diak => {
        return {
            nev: diak.nev,
            tantargy: diak.tantargy,
            jegy: diak.jegy + 1
        }
    })
    return noveltdiakok
}
function szures(){
    const szurtdiakok = diakok.filter(diak => diak.jegy == 5)
    return szurtdiakok
}
function atlag(){
    const atlagdiakok = diakok.reduce((atlag, diak) => atlag + diak.jegy, 0) / diakok.length
    return atlagdiakok
}
function infoOt(){
    const diak = diakok.find(diak => diak.jegy == 5 && diak.tantargy == "Informatika")
    return diak
}
function egyes(){
    const egyesdiakok = diakok.some(diak => diak.jegy == 1)
    return egyesdiakok
}
function legalabbharom(){
    const legalabbharomdiakok = diakok.every(diak => diak.jegy >= 3)
    return legalabbharomdiakok
}
function ujdiak(){
    const Nev = diakok.length + 1
    const Tantargy = document.getElementById("tantargy").value
    const Jegy = parseInt(document.getElementById("jegy").value)
    const diakok = [...diakok,{nev: String.toString(Nev), tantargy: Tantargy, jegy: Jegy}]
    return diakok
}