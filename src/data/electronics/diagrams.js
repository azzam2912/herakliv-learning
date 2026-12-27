// Cross-sections of the devices; format as in ../chips/diagrams.js.
import { FAB_DIAGRAMS } from './graphs-fb.js';
import { MS_DIAGRAMS } from './graphs-ms.js';

const L = (id, en = id) => ({ id, en });

export const DIAGRAMS = {
  ...FAB_DIAGRAMS,
  ...MS_DIAGRAMS,
  'dv-npn': {
    w: 640, h: 190,
    alt: L('Emitor n+, basis p yang tipis, dan kolektor n. Elektron mengalir dari emitor ke kolektor, sedikit hole mengalir dari basis ke emitor', 'n+ emitter, thin p base and n collector. Electrons flow from emitter to collector, a few holes from base to emitter'),
    boxes: [[60, 30, 190, 100, L('emitor\nn⁺, 10¹⁹', 'emitter\nn⁺, 10¹⁹'), 'emerald'], [270, 30, 70, 100, L('basis\np', 'base\np'), 'gold'], [360, 30, 220, 100, L('kolektor\nn', 'collector\nn'), 'emerald']],
    arrows: [{ p: [[90, 50], [560, 50]], t: L('elektron', 'electrons'), at: [130, 44] }, { p: [[300, 112], [200, 112]], t: 'hole', at: [226, 126] }, { p: [[305, 170], [305, 132]], t: 'B', at: [318, 164] }, { p: [[12, 80], [58, 80]], t: 'E', at: [30, 72], plain: true }, { p: [[580, 80], [628, 80]], t: 'C', at: [606, 72], plain: true }],
  },
  'dv-nmos': {
    w: 640, h: 230,
    alt: L('Penampang NMOS: gerbang di atas oksida, kanal di antara source dan drain n+, di dalam badan tipe p', 'Cross-section of an NMOS: gate on oxide, a channel between n+ source and drain, inside a p-type body'),
    boxes: [[20, 96, 600, 124, L('badan p', 'p body'), 'area'], [220, 40, 200, 34, L('gerbang', 'gate'), 'gold'], [220, 76, 200, 20, 'SiO₂'], [90, 98, 130, 46, 'source n⁺', 'emerald'], [420, 98, 130, 46, 'drain n⁺', 'emerald'], [220, 98, 172, 16, '', 'navy']],
    arrows: [{ p: [[228, 134], [412, 134]], t: L('elektron', 'electrons'), at: [320, 150] }, { p: [[155, 98], [155, 20]], t: 'S', at: [168, 30], plain: true }, { p: [[320, 40], [320, 12]], t: 'G', at: [334, 24], plain: true }, { p: [[485, 98], [485, 20]], t: 'D', at: [498, 30], plain: true }],
  },
};
