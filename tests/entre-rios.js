'use strict';
const assert = require('node:assert/strict');
global.window = global;
require('../js/reglas.js');
require('../js/jurisdicciones.js');
const modelo = MODELOS['entre-rios'];
const {categorias,oferta} = modelo.escenarios[0];
const presenta = (p,c) => oferta[p].includes(c);
function evaluar(marcas, listas=['p1'], regla=modelo.lcRegla){
  return Reglas.calificar(categorias,marcas,listas,presenta,regla);
}
function resultado(ev){
  return Object.fromEntries(ev.tramos.map(t=>[t.cat.code,t.partido || t.estado]));
}
const cruzado = evaluar({dip:['p2']});
assert.deepEqual(resultado(cruzado),{gob:'p1',sen:'p1',dip:'p2',int:'p1',con:'p1'});
assert.match(Reglas.veredicto(cruzado,{hayMarca:true}).tit,/cruzado válido/);
assert.deepEqual(resultado(evaluar({dip:['p1']})),resultado(evaluar({})));
assert.deepEqual(resultado(evaluar({dip:['p2','p4'],con:['p6']})),{gob:'p1',sen:'p1',dip:'nulo',int:'p1',con:'p6'});
assert.deepEqual(resultado(evaluar({gob:['p2']},['p5'])),{gob:'p2',sen:'blanco',dip:'p5',int:'p5',con:'p5'});
assert.deepEqual(Reglas.resumen(evaluar({dip:['p2']},[]).tramos),{valido:1,blanco:4,nulo:0});
assert.equal(resultado(evaluar({dip:['p1','p2']},[])).dip,'nulo');
assert.equal(resultado(evaluar({dip:['p2']},['p1'],'prevalece')).dip,'p1');
assert.equal(resultado(evaluar({dip:['p2']},['p1'],'repetidas')).dip,'nulo');
assert.deepEqual(Object.values(MODELOS).filter(m=>m.lcRegla==='porCategoria').map(m=>m.id),['entre-rios']);
console.log('Entre Ríos OK');
