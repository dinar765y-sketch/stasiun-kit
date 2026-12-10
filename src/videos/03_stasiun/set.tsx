// VIDEO 03 set: one <StationWorld> (flat desert plain + little depot) driven by stage().world.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {StationWorld} from '../../engine/kits/rail/depot';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => ({});
type P = {d: any; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod, cam}) => <StationWorld t={st.world} f={f} tod={tod} cam={cam} />;
export const SetAfter: React.FC<P> = () => null;
