// Every room has a file with its drawing (art) and the things you can click in it:
// n: name, x: where to stand, look: a line or a function, use: what a click does, on: {item: what using it here does}.
import * as shared from './shared.js';
import * as bed from './bed.js';
import * as living from './living.js';
import * as kitchen from './kitchen.js';
import * as balcony from './balcony.js';
import * as landing from './landing.js';
import * as street from './street.js';
import * as shop from './shop.js';
import * as pharmacy from './pharmacy.js';
import * as park from './park.js';
import * as porch from './porch.js';
import * as alba from './alba.js';
import * as metro from './metro.js';
import * as office from './office.js';
import * as ruiz from './ruiz.js';
import * as lift from './lift.js';
import * as roof from './roof.js';
import * as ibiza from './ibiza.js';

const all = {
  bed,
  living,
  kitchen,
  balcony,
  landing,
  street,
  shop,
  pharmacy,
  park,
  porch,
  alba,
  metro,
  office,
  ruiz,
  lift,
  roof,
  ibiza,
};
export const rooms = Object.fromEntries(Object.entries(all).map(([id, room]) => [id, room.art]));
export const things = Object.assign({}, shared.things, ...Object.values(all).map(room => room.things));
