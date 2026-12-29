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
test("numero no toma los elementos de una lista por cifras de un decimal", () => {
  for (const v of [[1, 2], [12], true, {}]) assert.ok(Number.isNaN(N.numero(v)));
});
test("numero rechaza el desborde y distingue el cero del subdesborde", () => {
  for (const v of ["1e309", "-1e309", "1e-400", "-0,1e-400", Infinity, -Infinity]) assert.ok(Number.isNaN(N.numero(v)), String(v));
  for (const [t, v] of [["0e-400", 0], ["-0,00E+9", -0], ["5e-324", Number.MIN_VALUE], ["1e308", 1e308]]) assert.equal(N.numero(t), v);
  assert.ok(N.lista("1e-400; 2").some(Number.isNaN));
});
test("pareceMiles reconoce los mismos signos iniciales que numero", () => {
  for (const t of ["−1.200", "–1,200", "\u00a0−12,500\u202f"]) assert.ok(N.pareceMiles(t), t);
  assert.equal(N.pareceMiles("−0.500"), false);
});
test("columnas preserva la posición de las celdas vacías de una hoja", () => {
  assert.deepEqual(N.columnas("\t1\t2"), ["", "1", "2"]);
  assert.deepEqual(N.columnas(" \t\t1,5\t\t2\t"), ["", "", "1,5", "", "2"]);
  assert.deepEqual(N.columnas("1,,3"), ["1", "", "3"]);
  assert.deepEqual(N.columnas("2, ,3"), ["2", "", "3"]);
  assert.deepEqual(N.columnas("1, 2, 3"), ["1", "2", "3"]);
  assert.deepEqual(N.columnas("tiempo (min); descenso (m)"), ["tiempo (min)", "descenso (m)"]);
});
test("columnas usa la misma gramática decimal al separar por espacios", () => {
  for (const t of ["−0,5 −78,5 2,5", "1,5e-2 3", ",5 ,6", "1,2 –2,5 3E2"]) {
    assert.deepEqual(N.columnas(t), t.split(" "), t);
  }
});
test("una cifra con miles y decimales mezclados no se convierte en dos datos", () => {
  for (const t of ["1.200,5", "1,200.5", "−12.345,67", "1\u202f200,5", "12\u00a0345"]) {
    assert.equal(N.columnas(t), null, t);
    assert.ok(N.lista(t).some(Number.isNaN), t);
  }
  assert.deepEqual(N.columnas("1.200, 5"), ["1.200", "5"]);
  assert.deepEqual(N.columnas("1.200;5"), ["1.200", "5"]);
  assert.deepEqual(N.columnas("0.510,2"), ["0.510", "2"]);
  assert.deepEqual(N.lista("1.200, 5"), [1.2, 5]);
});
test("lista señala huecos explícitos y no cambia la escala de ,5", () => {
  for (const t of ["1;;3", "1; ;3", "1,,3", "1, ,3", "1\t\t3", "1\t \t3", "1\n\n3"]) {
    assert.deepEqual(N.lista(t), [1, NaN, 3], t);
  }
  assert.deepEqual(N.lista(";2"), [NaN, 2]);
  assert.deepEqual(N.lista(",5"), [0.5]);
  assert.deepEqual(N.lista("−,5"), [-0.5]);
  assert.deepEqual(N.lista("1;\r\n2;"), [1, 2]);
  assert.deepEqual(N.lista("3   1 1 0"), [3, 1, 1, 0]);
  assert.ok(N.lista("2 4,5,").some(Number.isNaN));
});
test("celda protege texto interpretable como fórmula y conserva números con signo", () => {
  for (const s of ["=1+2", "+1+2", "-1+2", "@dato", " =1+2", "\r=1", "\n=1", "＝1+2", "＋1", "－1", "＠dato"]) {
    assert.equal(N.celda(s), '"\t' + s + '"', s);
  }
  assert.equal(N.celda("\t=1+2"), '"\t=1+2"');
  assert.equal(N.csv([['="a;b"', "x\ry", -12.5, "-2e-3", "+3", "-0,5"]]), '"\t=""a;b""","x\ry",-12.5,-2e-3,+3,"-0,5"' + "\n");
});
test("un número no finito en un enlace no se sustituye por null", () => {
  for (const n of [NaN, Infinity, -Infinity]) assert.throws(() => N.codificar({datos: [n]}), RangeError);
  assert.throws(() => N.decodificar(Buffer.from('{"x":1e500}').toString("base64url")), RangeError);
  assert.deepEqual(N.decodificar(N.codificar({x: null})), {x: null});
});
test("decodificar rechaza basura y bits sobrantes sin perder enlaces anteriores", () => {
  for (const t of ["e3 0", "e30\n", "e31", "e3", "e", "e30!"]) assert.throws(() => N.decodificar(t), t);
  for (const t of ["e30", "e30="]) assert.deepEqual(N.decodificar(t), {});
  const antiguo = Buffer.from('{"t":"Ñá🌋","x":[2,null]}').toString("base64");
  assert.deepEqual(N.decodificar(antiguo), { t: "Ñá🌋", x: [2, null] });
});
