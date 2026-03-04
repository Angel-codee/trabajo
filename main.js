const carroMarca = ["Toyota", "Honda", "Ford", "BMW"    ];
Array

//console.log(typeof carroMarca);

const car = {
type: "Fiat",
model: "500",
color: "white"
};

//console.log(car.type);     

const persona = {
nombre: "Eduardo",
apellido : "Hernandez",
saludar : function() {
return "Hola, " + this.nombre + " " + this.apellido;
}
};
console.log(persona.saludar());