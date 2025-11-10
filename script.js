const fs = require('node:fs');

let data;
try {
  data = fs.readFileSync('./input/fruit.csv', 'utf8');
  // console.log(data);
} catch (err) {
  console.error(err);
}

const stringArray = data.split(/\r?\n/);


const propertiesString = stringArray.shift();
// console.log(stringArray);
// console.log(propertiesString);

const studentsArray = [];

for (let i = 0; i < stringArray.length; i++) {
  const valueString = stringArray[i];
  //  console.log(i,element);


  const student = {};

  // console.log('giro n.', i);
  // console.log('Studente vuoto:', student);
  // console.log('Nome delle proprietà: (key)', propertiesString);
  // console.log('Valori delle proprietà: (value)', valueString);
  // console.log('-----------------------------');
  const propertiesArray = propertiesString.split(";");
  const valueArray = valueString.split(";");

  console.log(propertiesArray);
  console.log(valueArray);

  for (let j = 0; j < propertiesArray.length; j++) {
    const property = propertiesArray[j];
    const value = valueArray[j];
    student[property] = valueArray[j];

  }
  studentsArray.push(student);

}
console.log(studentsArray);

const jsnonArray = JSON.stringify(studentsArray);

try {
  fs.writeFileSync('./output/fruit-data.json', jsnonArray);

}
catch (err) {
  console.error(err);
}