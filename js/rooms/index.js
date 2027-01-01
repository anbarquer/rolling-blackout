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
import * as ingrid from './ingrid.js';
import * as metro from './metro.js';
import * as office from './office.js';
import * as rao from './rao.js';
import * as lift from './lift.js';
import * as roof from './roof.js';
import * as ship from './ship.js';
import * as moss from './moss.js';
import * as station from './station.js';
import * as evidence from './evidence.js';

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
  ingrid,
  metro,
  office,
  rao,
  lift,
  roof,
  ship,
  moss,
  station,
  evidence,
};
export const rooms = Object.fromEntries(Object.entries(all).map(([id, room]) => [id, room.art]));
export const things = Object.assign({}, shared.things, ...Object.values(all).map(room => room.things));
