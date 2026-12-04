var PNG = require('../lib/png.js').PNG;

var veil = { name: 'veil', width: 13, height: 10, pass: 3 };
var mast = { name: 'mast', width: 20, height: 9, pass: 5 };
var gap = { name: 'gap', width: 7, height: 5, pass: 6 };
var band = { name: 'band', width: 9, height: 9, pass: 4 };

function show(spec) {
  if (typeof PNG.passFill !== 'function') {
    console.log(spec.name + ' pass missing');
    return;
  }
  console.log(spec.name + ' ' + PNG.passFill(spec.width, spec.height, spec.pass));
}

show(veil);
show(mast);
show(gap);
show(band);
