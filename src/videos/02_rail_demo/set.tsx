// RAIL demo set: one <RailWorld> driven by stage().rail. Kits: engine/kits/rail (canyon, sky, track, loco, station, bridge, props).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {RailWorld} from '../../engine/kits/rail/station';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({});
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod, cam}) => <RailWorld t={st.rail} f={f} tod={tod} cam={cam} />;
export const SetAfter: React.FC<P> = () => null;
