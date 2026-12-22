"use strict";
const test = require("node:test"), assert = require("node:assert/strict");
const N = require("../nucleo.js");
test("esc protege los cinco signos y admite vacíos", () => {
  assert.equal(N.esc(`<a b="1" c='2'>&`), "&lt;a b=&quot;1&quot; c=&#39;2&#39;&gt;&amp;");
  assert.equal(N.esc(null) + N.esc(undefined), ""); assert.equal(N.esc(0), "0");
});
test("numero acepta punto y coma decimal, y rechaza lo que solo se entiende a medias", () => {
  for (const [t, v] of [["12,5", 12.5], ["12.5", 12.5], [" -0,65 ", -0.65], ["−3", -3], [",5", 0.5], ["7.", 7], ["1e-3", 0.001], [4, 4]]) assert.equal(N.numero(t), v, String(t));
  for (const t of ["", null, undefined, "12abc", "1.200,5", "1,200.5", "1 200", "5 m", "-", ".", "0x10", "Infinity"]) assert.ok(Number.isNaN(N.numero(t)), String(t));
});
test("pareceMiles", () => {
  for (const t of ["1.200", "12,500", "-1.200"]) assert.ok(N.pareceMiles(t), t);
  for (const t of ["0.200", "1.20", "1200", "1.2000"]) assert.ok(!N.pareceMiles(t), t);
});
test("csv pone comillas solo donde hacen falta", () => {
  assert.equal(N.csv([["a", "b;c", 'd"e', null, 0], ["x\ny", "z,1"]]), 'a,"b;c","d""e",,0\n"x\ny","z,1"\n');
});
test("los enlaces van y vuelven, y los dañados fallan", () => {
  const o = { t: "Río Ñapo · 12,5 Ω·m · 𝛿\n", x: [1, null], n: -0.5 };
  assert.deepEqual(N.decodificar(N.codificar(o)), o); assert.match(N.codificar(o), /^[\w-]+$/);
  assert.throws(() => N.decodificar("%%%")); assert.throws(() => N.decodificar("_w"));
});
test("columnas distingue la coma decimal del separador", () => {
  const c = N.columnas;
  for (const t of ["-0,51; -78,5; 2,5", "-0,51\t-78,5\t2,5", "-0,51 -78,5  2,5", " -0,51;-78,5;2,5; "]) assert.deepEqual(c(t), ["-0,51", "-78,5", "2,5"], t);
  for (const t of ["-0.51, -78.5, 2.5", "-0.51,-78.5,2.5", "-0.51 -78.5 2.5", "-0.51; -78.5; 2.5"]) assert.deepEqual(c(t), ["-0.51", "-78.5", "2.5"], t);
  assert.deepEqual(c("Baños de Agua,-1.396,-78.42"), ["Baños de Agua", "-1.396", "-78.42"]);
  assert.deepEqual(c("Baños, Tungurahua; -1,396; -78,42"), ["Baños, Tungurahua", "-1,396", "-78,42"]);
  assert.deepEqual(c("780123,5 9942100 2"), ["780123,5", "9942100", "2"]);
  assert.deepEqual(c("a;;b"), ["a", "", "b"]); assert.deepEqual(c(""), []); assert.equal(c("0,5, 1,2, 3"), null);
});
test("lista lee campos escritos a mano", () => {
  for (const [t, v] of [["2, 5, 10", [2, 5, 10]], ["2,5,10", [2, 5, 10]], ["2, 5 10", [2, 5, 10]], ["0.5 2", [0.5, 2]], ["0,5; 2", [0.5, 2]], ["0,5 2", [0.5, 2]], ["80,5 12,3", [80.5, 12.3]], ["7", [7]], ["2, 5,", [2, 5]], ["", []]]) assert.deepEqual(N.lista(t), v, t);
  for (const t of ["80,5, 12,3", "2; x", "2; 1.200,5"]) assert.ok(N.lista(t).some(Number.isNaN), t);
});
