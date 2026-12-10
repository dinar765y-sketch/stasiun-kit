// VIDEO 03 camera: low wide lens, one take per shot. Signature moves of THIS video (not reused from the rail demo): crane-up reveals,
// a top-down shot over the bucket field, an orbit around the finished sign. Framing is solved by the engine; gates check it.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  depot: [[2.9, 1.3, -3], 4.2], sign: [[3.25, 2.2, -3], 1.35], s3: [[2.5, 0.5, -1.5], 1.4], lizard: [[-2.0, 0.06, 2.8], 0.3], pay: [[0.2, 1.15, 3.1], 0.9], stop: [[0, 0.9, -5], 2.4],
  cyl: [[1.0, 0.8, -2.5], 1.1], tcard: [[-0.3, 2.0, 1.3], 2.3], xsec: [[1.0, 2.4, 2.6], 2.2], field: [[-15, 0, -2], 13], cash: [[0.1, 0.25, 0.9], 0.55], town: [[0, 2, -1], 11],
};
export const TAKES: Take[] = [
  {name: 'wide', why: 'hook: empty plain, one little depot, crane down toward it', keys: [K(R.wide, 'prop:depot', 'EWS', -35, 14, 55, {push: 1.25, crane: -8})]},
  {name: 'hammer', why: 'cut in: the builder hammering, proud', keys: [K(R.hammer, 'surveyor', 'MCU', -50, 5, 48, {push: 1.08})]},
  {name: 'baron', why: 'boss laughs bent over, then points at the depot', keys: [K(R.baron, 'baron', 'MCU', -65, 4, 50, {push: 1.05, arc: -18})]},
  {name: 'mandor', why: 'foreman jokes, lizard at his feet', keys: [K(R.mandor, 'mandor', 'MCU', -55, 3, 48, {push: 1.05}), K(R.mandor + 1.9, 'prop:lizard', 'CU', -40, 12, 42, {move: 'dolly', lead: 0.1, dur: 0.5})]},
  {name: 'nail', why: 'she stays calm, then nails the little board', keys: [K(R.nail, 'surveyor', 'MS', -35, 3, 52, {push: 1.05}), K(R.nail + 1.8, 'prop:sign', 'CU', -70, 2, 42, {move: 'dolly', lead: 0.1, dur: 0.6})]},
  {name: 's1', why: 'summer one: a train thunders past without stopping', keys: [K(R.s1, 'prop:depot', 'WS', -55, 3, 58, {push: 1.04})]},
  {name: 's2', why: 'summer two: the pay slip is cut in half', keys: [K(R.s2, 'prop:pay', 'MCU', 0, 3, 46, {push: 1.1})]},
  {name: 's3', why: 'summer three: asleep on the deck, amber light, low angle', keys: [K(R.s3, 'prop:s3', 'MS', -40, 9, 55, {push: 1.05, arc: -12})]},
  {name: 'boast', why: 'the boss shows off the new express (orbit)', keys: [K(R.boast, 'baron', 'MS', -35, 10, 54, {push: 1.04, arc: -32})]},
  {name: 'rush', why: 'the express charges in and dies in front of the depot', keys: [K(R.rush, 'prop:stop', 'WS', 6, 3, 60, {push: 1.18})]},
  {name: 'hiss', why: 'macro: steam jets and the dead pressure gauge', keys: [K(R.hiss, 'prop:cyl', 'MCU', 28, 7, 50, {push: 1.06})]},
  {name: 'tender', why: 'survey card: one mile costs a hundred gallons', keys: [K(R.tender, 'prop:tcard', 'MS', 0, 2, 50, {push: 1.12})]},
  {name: 'map', why: 'survey card: 160 dry miles, one tank covers 100', keys: [K(R.map, 'prop:tcard', 'MS', 0, 2, 50, {push: 1.08})]},
  {name: 'runner', why: 'gag: marathon runner, zero water stops', keys: [K(R.runner, 'pelari', 'FS', -22, 2, 56, {push: 1.0})]},
  {name: 'xsec', why: 'cut-away: the spring under the platform', keys: [K(R.xsec, 'prop:xsec', 'MS', 0, 2, 50, {push: 1.12})]},
  {name: 'hat', why: 'the boss steps down, hat in hand', keys: [K(R.hat, ['baron', 'surveyor'], 'MCU', 0, 3, 46, {push: 1.05})]},
  {name: 'bucket', why: 'she holds out the bucket: twenty-five cents', keys: [K(R.bucket, ['surveyor', 'baron'], 'MCU', -15, 3, 48, {push: 1.07})]},
  {name: 'field', why: 'top-down: two thousand buckets', keys: [K(R.field, 'prop:field', 'MS', 0, 52, 68, {push: 1.04})]},
  {name: 'cash', why: 'macro: five hundred dollars, cash', keys: [K(R.cash, 'prop:cash', 'CU', 20, 16, 46, {push: 1.15})]},
  {name: 'town', why: 'crane-up reveal: the town that grew around the deck', keys: [K(R.town, 'prop:town', 'WS', -30, 16, 62, {arc: 20, push: 1.04})]},
  {name: 'sign', why: 'orbit the finished sign: Antah Berantah', keys: [K(R.sign, 'prop:sign', 'MCU', -60, 6, 44, {push: 1.1, arc: 12})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
