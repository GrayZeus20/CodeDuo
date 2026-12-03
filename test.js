/* CodeDuo — self-test. Run: node test.js
 * `package.json` = type:module → file ini ESM (import), sama seperti modul mesin. */
'use strict';
import assert from 'node:assert/strict';
import { normalizeCode, quoteNormalized, canonCode, checkFill, checkCode, checkArrange } from './checkers.js';
import { CURRICULUM, syncPath, stepsForTopic, allQuestionIds, resolveQuestion, questionKey, TIER_ORDER, STEP_SIZE } from './content.js';
import * as SRS from './srs.js';
import { BGM } from './bgm.js';
import { routeInfo, getStreakRealtime, syncStreakRealtime, getLearnedConcepts, clearLearnedConcepts, stateReset, importSaveData, getTheme, setTheme, toggleTheme, getResolvedTheme } from './src/store.js';
import {
  distillConceptInsight, learnConceptFromExercise, learnConceptFromLessonFinish,
  createDialogueModel, updateDialogueModel, scoreAndRankLearnedDialogues,
  getAiTapDialogue,
} from './src/aiDialogue.js';
import {
  isNotificationSupported,
  getPermissionStatus,
  getNotificationSettings,
  updateNotificationSettings,
  subscribeNotifications,
} from './src/notifications.js';
import { showToast, dismissToast, showConfirm, getUiFeedbackState } from './src/uiFeedback.js';
import { evaluateWorkbenchCircuit, buildSimInputsFromCircuit, WORKBENCH_CHALLENGES } from './src/lib/workbenchEngine.js';
import {
  ROBOT_MOODS, ROBOT_STATES, robotSVG, robotSay, robotReact,
  stateFromMood, ledMatrixFor, mountRobotHead,
  RH_MOTION, RH_COLORS, _rhHash, _rhFrame, _rhMotionFor, _rhFaceGrid,
  EXPR_STATES, EXPR_FEATURES, exprFeatures, exprLabelIndex,
  createExpressionModel, restoreExpressionModel, exprLearn, exprProbs, pickExpression, stateToMood,
} from './robot.js';

let passed = 0;
let failed = 0;
function t(name, fn) {
  try {
    fn();
    passed++;
    console.log('ok  ' + name);
  } catch (e) {
    failed++;
    console.error('FAIL ' + name + ' — ' + e.message);
  }
}

/* --- normalizeCode --- */
t('normalize: case + trim + semicolon', () => {
  assert.strictEqual(normalizeCode('  WHERE  ;'), 'where');
});
t('normalize: smart quotes + multiline collapse', () => {
  assert.strictEqual(normalizeCode('“select”\n  *'), '"select" *');
});
t('normalize: null/undefined safe', () => {
  assert.strictEqual(normalizeCode(null), '');
  assert.strictEqual(normalizeCode(undefined), '');
});

/* --- checkFill --- */
t('fill happy: accept variant with different case/semicolon', () => {
  assert.strictEqual(checkFill('WHERE;', ['where']).correct, true);
});
t('fill happy: alternatif accept', () => {
  assert.strictEqual(checkFill('off', ['"off"', 'off']).correct, true);
});
t('fill happy: kutip tunggal dan ganda ekuivalen', () => {
  assert.strictEqual(checkFill("'off'", ['"off"']).correct, true);
  assert.strictEqual(checkFill('"off"', ["'off'"]).correct, true);
  assert.strictEqual(checkFill("'puncak'", ['"puncak"']).correct, true);
});
t('fill happy: spasi di sekitar operator/simbol diabaikan', () => {
  assert.strictEqual(checkFill('1/1', ['1 / 1']).correct, true);
  assert.strictEqual(checkFill('1 / 1', ['1/1']).correct, true);
  assert.strictEqual(checkFill('... b', ['...b']).correct, true);
  assert.strictEqual(checkFill('a + b', ['a+b']).correct, true);
  assert.strictEqual(checkFill('a+b', ['a + b']).correct, true);
});
t('fill edge: kosong ditolak', () => {
  const r = checkFill('   ', ['where']);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.reason, 'empty');
});
t('fill error: salah ditolak', () => {
  assert.strictEqual(checkFill('selectt', ['select']).correct, false);
});
t('fill: mendekati / kurang sedikit memberikan close: true', () => {
  const r = checkFill('translat', ['translateX']);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.close, true);
});
t('fill: spasi tanpa tanda kutip memberikan close: true dengan petunjuk kutip', () => {
  const r = checkFill(' ', ["' '", '" "']);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.close, true);
  assert.ok(r.message.includes('tanda kutip'));
});
t('fill: tag HTML beda kurung siku memberikan close: true dengan petunjuk < >', () => {
  const r = checkFill('<header>', ['header']);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.close, true);
  assert.ok(r.message.includes('< >'));
});

/* --- checkArrange --- */
const blocks = ['b0', 'b1', 'b2'];
t('arrange happy: urut benar', () => {
  assert.strictEqual(checkArrange(['b0', 'b1', 'b2'], blocks).correct, true);
});
t('arrange edge: belum lengkap', () => {
  const r = checkArrange(['b0'], blocks);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.reason, 'incomplete');
});
t('arrange error: urut salah', () => {
  const r = checkArrange(['b2', 'b1', 'b0'], blocks);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.close, true);
});
t('arrange error: urut salah total (semua posisi meleset tapi blok lengkap) tetap close: true', () => {
  const r = checkArrange(['b1', 'b2', 'b0'], blocks);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.close, true);
});
t('arrange error: null userOrder', () => {
  assert.strictEqual(checkArrange(null, blocks).correct, false);
});
/* --- arrange dengan urutan alternatif yang sama-sama sah (`answers`) ---
 * Kasus nyata: di dalam <ul>, urutan <li> boleh ditukar — keduanya sama benar. */
t('arrange answers: urutan alternatif yang sah diterima', () => {
  const listBlocks = ['c0', 'c1', 'c2', 'c3'];
  const r = checkArrange(['c0', 'c2', 'c1', 'c3'], listBlocks, [['c0', 'c2', 'c1', 'c3']]);
  assert.strictEqual(r.correct, true);
});
t('arrange answers: urutan asli tetap diterima', () => {
  const listBlocks = ['c0', 'c1', 'c2', 'c3'];
  const r = checkArrange(['c0', 'c1', 'c2', 'c3'], listBlocks, [['c0', 'c2', 'c1', 'c3']]);
  assert.strictEqual(r.correct, true);
});
t('arrange answers: urutan yang tetap salah tidak ikut diterima', () => {
  const listBlocks = ['c0', 'c1', 'c2', 'c3'];
  const r = checkArrange(['c3', 'c1', 'c2', 'c0'], listBlocks, [['c0', 'c2', 'c1', 'c3']]);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.close, true);
});
t('arrange answers: answers kosong/rusak tidak merusak penilaian', () => {
  assert.strictEqual(checkArrange(['b0', 'b1', 'b2'], blocks, []).correct, true);
  assert.strictEqual(checkArrange(['b1', 'b0', 'b2'], blocks, [[1, 2]]).correct, false);
});
t('arrange answers: tahan beda tipe string/angka (UI kirim "0", konten simpan 0)', () => {
  /* Regresi: UI mengirim id blok sebagai string, `answers` di konten berupa angka.
   * Sebelum diperbaiki, '0' !== 0 membuat urutan sah dinilai salah. */
  const listBlocks = ['0', '1', '2', '3'];
  assert.strictEqual(checkArrange(['0', '2', '1', '3'], listBlocks, [[0, 2, 1, 3]]).correct, true);
  assert.strictEqual(checkArrange([0, 2, 1, 3], listBlocks, [['0', '2', '1', '3']]).correct, true);
});
t('arrange answers: kurikulum — tiap answers adalah permutasi lengkap & index sah', () => {
  let checked = 0;
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'arrange' || !Array.isArray(ex.answers)) return;
      const where = topic.id + '/' + lesson.id + '#' + i;
      ex.answers.forEach((order) => {
        assert.strictEqual(order.length, ex.blocks.length, where + ' panjang answers');
        const sorted = order.slice().sort((a, b) => a - b).join(',');
        const expected = ex.blocks.map((_, k) => k).sort((a, b) => a - b).join(',');
        assert.strictEqual(sorted, expected, where + ' harus permutasi index 0..n-1');
      });
      checked++;
    });
  }));
  assert.ok(checked > 0, 'harus ada soal arrange ber-answers');
});

/* --- checkCode --- */
const specAdd = {
  fnName: 'tambah',
  tests: [
    { args: [1, 2], expected: 3 },
    { args: [-5, 5], expected: 0 },
  ],
};
t('code happy: fungsi benar lolos semua tes', () => {
  assert.strictEqual(checkCode('function tambah(a,b){ return a+b; }', specAdd).correct, true);
});
t('code edge: tes terakhir gagal → salah', () => {
  const r = checkCode('function tambah(a,b){ return a-b; }', specAdd);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.reason, 'wrong-output');
});
t('code error: kosong', () => {
  assert.strictEqual(checkCode('', specAdd).reason, 'empty');
});
t('code error: syntax error ditangkap', () => {
  const r = checkCode('function tambah(a,b){ return a+ }', specAdd);
  assert.strictEqual(r.correct, false);
  assert.strictEqual(r.reason, 'syntax');
});
t('code error: fn tidak ada', () => {
  const r = checkCode('const tambah = 1;', specAdd);
  assert.strictEqual(r.reason, 'missing-fn');
});
t('code error: throw di runtime ditangkap', () => {
  const r = checkCode('function tambah(){ throw new Error("boom"); }', specAdd);
  assert.strictEqual(r.reason, 'runtime');
  assert.ok(r.message.includes('boom'));
});
t('code edge: arrow function juga valid', () => {
  assert.strictEqual(checkCode('const tambah = (a,b) => a+b;', specAdd).correct, true);
});
t('code: implementasi alternatif tetap dinilai dari hasilnya', () => {
  const result = checkCode(
    'function tambah(a,b){ let total = 0; for (const n of [a,b]) total += n; return total; }',
    specAdd,
  );
  assert.strictEqual(result.correct, true);
});
t('code: urutan properti objek tidak memengaruhi hasil setara', () => {
  const spec = { fnName: 'buatUser', tests: [{ args: [], expected: { nama: 'Ayu', usia: 17 } }] };
  const result = checkCode('function buatUser(){ return { usia: 17, nama: "Ayu" }; }', spec);
  assert.strictEqual(result.correct, true);
});
t('code: urutan elemen array tetap harus sesuai hasil yang diminta', () => {
  const spec = { fnName: 'hitungMundur', tests: [{ args: [3], expected: [3, 2, 1] }] };
  const result = checkCode('function hitungMundur(n){ return [1, 2, 3]; }', spec);
  assert.strictEqual(result.correct, false);
});
t('code: objek khusus tidak disamakan dengan objek kosong', () => {
  const spec = { fnName: 'hasil', tests: [{ args: [], expected: {} }] };
  const result = checkCode('function hasil(){ return new Date(0); }', spec);
  assert.strictEqual(result.correct, false);
});

/* --- CURRICULUM integrity (guards the class of bug where a `tests` expectation
 *     does not match its own `explain` solution, or an mc index is out of range) --- */
const EX_TYPES = ['mc', 'fill', 'code', 'preview', 'arrange', 'wiring'];
let totalSoal = 0;

const TIERS = TIER_ORDER;

t('curriculum: 37 topik dengan pelajaran berjenjang (bahasa dipisah jadi topik sendiri)', () => {
  assert.strictEqual(CURRICULUM.length, 37);
  CURRICULUM.forEach((topic) => {
    assert.strictEqual(topic.lessons.length, 31, topic.id);
    const counts = { Dasar: 0, Menengah: 0, Advance: 0 };
    topic.lessons.forEach((lesson) => {
      assert.ok(TIERS.includes(lesson.level), topic.id + '/' + lesson.id + ' level=' + lesson.level);
      counts[lesson.level] += 1;
    });
    assert.strictEqual(counts.Dasar, 10, topic.id + ' Dasar');
    assert.strictEqual(counts.Menengah, 10, topic.id + ' Menengah');
    assert.strictEqual(counts.Advance, 11, topic.id + ' Advance');
  });
});
t('curriculum: tiap topik 100 Dasar + 100 Menengah + 105 Advance soal', () => {
  CURRICULUM.forEach((topic) => {
    const counts = { Dasar: 0, Menengah: 0, Advance: 0 };
    topic.lessons.forEach((l) => {
      counts[l.level] += l.exercises.length;
    });
    assert.strictEqual(counts.Dasar, 100, topic.id + ' Dasar');
    assert.strictEqual(counts.Menengah, 100, topic.id + ' Menengah');
    assert.strictEqual(counts.Advance, 105, topic.id + ' Advance');
  });
});
t('curriculum: id topik & pelajaran unik', () => {
  const topicIds = CURRICULUM.map((x) => x.id);
  assert.strictEqual(new Set(topicIds).size, topicIds.length);
  const lessonIds = CURRICULUM.flatMap((x) => x.lessons.map((l) => l.id));
  assert.strictEqual(new Set(lessonIds).size, lessonIds.length);
});
t('curriculum: tiap soal punya tipe valid + q + explain', () => {
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      totalSoal += 1;
      const where = topic.id + '/' + lesson.id + '#' + i;
      assert.ok(EX_TYPES.includes(ex.type), where + ' tipe=' + ex.type);
      assert.ok(ex.q && ex.q.length > 0, where + ' q kosong');
      assert.ok(ex.explain && ex.explain.length > 0, where + ' explain kosong');
    });
  }));
});
t('curriculum: mc — index jawaban dalam rentang options', () => {
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'mc') return;
      const where = topic.id + '/' + lesson.id + '#' + i;
      assert.ok(Array.isArray(ex.options) && ex.options.length >= 2, where + ' options');
      assert.ok(Number.isInteger(ex.a) && ex.a >= 0 && ex.a < ex.options.length, where + ' a=' + ex.a);
    });
  }));
});
t('curriculum: fill — accept non-empty array', () => {
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'fill') return;
      const where = topic.id + '/' + lesson.id + '#' + i;
      assert.ok(Array.isArray(ex.accept) && ex.accept.length > 0, where + ' accept');
      assert.ok(typeof ex.code === 'string' && ex.code.includes('___'), where + ' code harus memuat ___');
    });
  }));
});
t('curriculum: code — fn + tests valid, solusi dari explain lolos', () => {
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'code') return;
      /* Sketsa Arduino punya jalur sendiri (simulator), bukan checkCode JS. */
      if (ex.sim === 'arduino') return;
      const where = topic.id + '/' + lesson.id + '#' + i;
      assert.ok(typeof ex.fn === 'string' && ex.fn, where + ' fn');
      assert.ok(Array.isArray(ex.tests) && ex.tests.length > 0, where + ' tests');
      ex.tests.forEach((tc) => assert.ok(Array.isArray(tc.args), where + ' args'));
    });
  }));
});
t('curriculum: code — solusi referensi lolos checkCode (cegah expected≠solusi)', () => {
  let checked = 0;
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'code') return;
      if (ex.sim === 'arduino') return;
      const where = topic.id + '/' + lesson.id + '#' + i;
      assert.ok(typeof ex.solution === 'string' && ex.solution.trim(), where + ' wajib punya field solution');
      const r = checkCode(ex.solution, { fnName: ex.fn, tests: ex.tests });
      assert.ok(r.correct, where + ' solusi referensi gagal: ' + (r.message || r.reason));
      checked += 1;
    });
  }));
  assert.ok(checked >= 6, 'harus ada >=6 soal code, dapat ' + checked);
});
t('curriculum: preview — must non-empty & lang html|css', () => {
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'preview') return;
      const where = topic.id + '/' + lesson.id + '#' + i;
      assert.ok(['html', 'css'].includes(ex.lang), where + ' lang=' + ex.lang);
      assert.ok(Array.isArray(ex.must) && ex.must.length > 0, where + ' must');
    });
  }));
});
t('curriculum: arrange — blocks non-empty', () => {
  CURRICULUM.forEach((topic) => topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'arrange') return;
      const where = topic.id + '/' + lesson.id + '#' + i;
      assert.ok(Array.isArray(ex.blocks) && ex.blocks.length >= 2, where + ' blocks');
    });
  }));
});
t('curriculum: verifikasi perbaikan bug soal', () => {
  const html21_6 = resolveQuestion('html|html-21#6');
  assert.ok(html21_6.accept.includes('mp4'), 'html-21#6 harus terima mp4');
  assert.ok(html21_6.code.includes('film.mp4'), 'html-21#6 code harus film.mp4');

  const html26_9 = resolveQuestion('html|html-26#9');
  assert.ok(html26_9.accept.includes('petunjuk'), 'html-26#9 harus terima petunjuk');

  const css24_1 = resolveQuestion('css|css-24#1');
  assert.ok(css24_1.accept.includes('translateX') || css24_1.accept.includes('X'), 'css-24#1 harus terima translateX/X');
  assert.ok(css24_1.code.includes('translate___'), 'css-24#1 code harus translate___');

  const sql12_4 = resolveQuestion('sql|sql-12#4');
  assert.ok(sql12_4.accept.includes('bulan'), 'sql-12#4 harus terima bulan');

  const js22_1 = resolveQuestion('js|js-22#1');
  assert.ok(js22_1.accept.includes('nama') && js22_1.accept.includes('name'), 'js-22#1 harus terima nama dan name');

  const html1_1 = resolveQuestion('html|html-1#1');
  assert.ok(html1_1.accept.includes('<!doctype html>') && html1_1.accept.includes('<!DOCTYPE html>'), 'html-1#1 harus terima doctype varian');

  const html9_2 = resolveQuestion('html|html-9#2');
  assert.strictEqual(html9_2.accept.length, 1, 'html-9#2 accept tidak boleh duplikat');

  const js21_7 = resolveQuestion('js|js-21#7');
  const js21_blocks = js21_7.blocks.map((b) => b.trim());
  assert.strictEqual(new Set(js21_blocks).size, js21_blocks.length, 'js-21#7 blok tidak boleh ambigu/duplikat');

  const ds2_4 = resolveQuestion('ds|ds-2#4');
  assert.ok(!ds2_4.accept.includes(' '), 'ds-2#4 tidak boleh memiliki accept spasi kosong');

  const html4_5 = resolveQuestion('html|html-4#5');
  assert.ok(html4_5.accept.includes('#puncak') && html4_5.accept.includes('puncak'), 'html-4#5 harus terima #puncak dan puncak');

  const html9_7 = resolveQuestion('html|html-9#7');
  assert.ok(html9_7.q.includes('Halo Dunia'), 'html-9#7 soal harus menyebutkan teks Halo Dunia');
  assert.ok(html9_7.accept.includes('Halo Dunia') && html9_7.accept.includes('halo dunia'), 'html-9#7 harus terima Halo Dunia');

  const ts11_1 = resolveQuestion('ts|ts-11#1');
  assert.ok(ts11_1.accept.includes("'off'"), 'ts-11#1 harus terima \'off\'');

  const css1_9 = resolveQuestion('css|css-1#9');
  assert.ok(css1_9.accept.includes('#konten'), 'css-1#9 harus terima #konten');
});
t('curriculum: jumlah soal terdokumentasi (11285)', () => {
  assert.strictEqual(totalSoal, 11285);
});
t('curriculum: topik "Blok Web" tetap ada (peta fungsi tiap blok)', () => {
  const web = CURRICULUM.find((t) => t.id === 'web');
  assert.ok(web, 'topik web hilang');
  assert.strictEqual(web.lessons.length, 31);
  assert.ok(web.lessons.some((l) => /css/i.test(l.title + JSON.stringify(l.exercises))), 'harus menyebut CSS');
});
t('curriculum: tiap bahasa/framework punya topik sendiri dengan 3 jenjang lengkap', () => {
  const expected = {
    react: 'React', nextjs: 'Next.js', laravel: 'Laravel', ruby: 'Ruby', rails: 'Ruby on Rails',
    elysia: 'Elysia', go: 'Go', flutter: 'Flutter', dart: 'Dart', kotlin: 'Kotlin',
    java: 'Java', python: 'Python', matlab: 'MATLAB', php: 'PHP', c: 'C', cpp: 'C++',
  };
  Object.entries(expected).forEach(([id, name]) => {
    const topic = CURRICULUM.find((t) => t.id === id);
    assert.ok(topic, 'topik ' + id + ' hilang');
    assert.strictEqual(topic.name, name, id + ' nama');
    const perLevel = { Dasar: 0, Menengah: 0, Advance: 0 };
    topic.lessons.forEach((l) => { perLevel[l.level] += 1; });
    assert.deepStrictEqual(perLevel, { Dasar: 10, Menengah: 10, Advance: 11 }, id + ' pelajaran per jenjang');
    assert.strictEqual(topic.lessons.reduce((n, l) => n + l.exercises.length, 0), 305, id + ' total soal');
    const master = topic.lessons.filter((l) => /^Master Review/.test(l.title));
    assert.strictEqual(master.length, 1, id + ' butuh satu Master Review');
    assert.strictEqual(master[0].exercises.length, 5, id + ' Master Review 5 soal');
  });
});
t('curriculum: tiap topik bahasa punya step per pelajaran, tanpa bercampur', () => {
  ['react', 'nextjs', 'laravel', 'go', 'cpp'].forEach((id) => {
    const topic = CURRICULUM.find((t) => t.id === id);
    const nodes = stepsForTopic(topic).filter((node) => node.kind === 'step');
    assert.strictEqual(nodes.length, 31, id + ' jumlah step');
    topic.lessons.forEach((lesson) => {
      const node = nodes.find((step) => step.lessonId === lesson.id);
      assert.ok(node, id + '/' + lesson.id + ' harus memiliki step sendiri');
      assert.ok(node.questionIds.every((key) => key.includes('|' + lesson.id + '#')), id + '/' + lesson.id + ' bercampur');
    });
  });
});

/* --- syncPath: migrasi path tersimpan saat kurikulum bertambah --- */
t('syncPath: topik baru masuk, urutan lama dipertahankan', () => {
  const old = ['css', 'html', 'js'];
  const out = syncPath(old, () => 0.5);
  assert.strictEqual(out.length, CURRICULUM.length);
  assert.deepStrictEqual(out.slice(0, 3), old, 'urutan lama harus tetap di depan');
  assert.ok(out.includes('web'), 'topik web harus muncul');
});
t('syncPath: id usang (sudah dihapus kurikulum) dibuang', () => {
  const out = syncPath(['css', 'topik-hantu', 'html'], () => 0.5);
  assert.ok(!out.includes('topik-hantu'));
  assert.strictEqual(new Set(out).size, out.length, 'tanpa duplikat');
  assert.strictEqual(out.length, CURRICULUM.length);
});
t('syncPath: input null/rusak → path lengkap penuh', () => {
  [null, undefined, 'bukan-array', []].forEach((bad) => {
    const out = syncPath(bad, () => 0.5);
    assert.strictEqual(out.length, CURRICULUM.length);
  });
});
t('syncPath: deterministik dengan rng sama', () => {
  const a = syncPath(['css'], () => 0.25);
  const b = syncPath(['css'], () => 0.25);
  assert.deepStrictEqual(a, b);
});

/* --- stepsForTopic: tiap pelajaran menjadi step, ujian tiap tier --- */
t('steps: tiap pelajaran punya step; tiap topik punya 31 step + 3 ujian', () => {
  CURRICULUM.forEach((topic) => {
    const nodes = stepsForTopic(topic);
    const expectedStepCount = 31;
    assert.strictEqual(nodes.length, expectedStepCount + 3, topic.id + ' nodes=' + nodes.length);
    const steps = nodes.filter((n) => n.kind === 'step');
    const tests = nodes.filter((n) => n.kind === 'test');
    assert.strictEqual(steps.length, expectedStepCount, topic.id + ' step');
    TIER_ORDER.forEach((tier) => {
      const expectedTierSteps = tier === 'Advance' ? 11 : 10;
      assert.strictEqual(
        steps.filter((step) => step.tier === tier).length,
        expectedTierSteps,
        topic.id + ' ' + tier + ' steps',
      );
    });
    assert.strictEqual(tests.length, 3, topic.id + ' ujian');
    steps.forEach((n) => assert.ok(n.questionIds.length >= 5, topic.id + '/' + n.id + ' soal=' + n.questionIds.length));
    tests.forEach((n) => {
      assert.strictEqual(n.questionIds.length, STEP_SIZE, topic.id + '/' + n.id + ' soal ujian');
    });
    assert.deepStrictEqual(tests.map((n) => n.tier), TIER_ORDER, topic.id + ' urutan tier');
  });
});
t('steps: stepsForTopic menutup SEMUA soal kurikulum (tanpa duplikat/hilang)', () => {
  const seen = new Set();
  CURRICULUM.forEach((topic) => {
    stepsForTopic(topic).filter((n) => n.kind === 'step').forEach((n) => {
      n.questionIds.forEach((k) => {
        assert.ok(!seen.has(k), 'kunci duplikat: ' + k);
        seen.add(k);
      });
    });
  });
  const bank = allQuestionIds();
  assert.strictEqual(seen.size, bank.length, 'step menutup ' + seen.size + ' vs bank ' + bank.length);
  assert.strictEqual(bank.length, 11285, 'total bank=' + bank.length);
});
t('steps: id node unik lintas kurikulum + bentuk id benar', () => {
  const ids = CURRICULUM.flatMap((t) => stepsForTopic(t).map((n) => n.id));
  assert.strictEqual(new Set(ids).size, ids.length, 'nodeId duplikat');
  ids.forEach((id) => assert.ok(/^[a-z0-9-]+--\d+$/.test(id) || /^[a-z0-9-]+--\d+--test$/.test(id), 'bentuk id: ' + id));
});
t('steps: questionKey stabil & resolveQuestion mengambil objek yang benar', () => {
  const t0 = CURRICULUM[0];
  const l0 = t0.lessons[0];
  assert.strictEqual(questionKey(t0.id, l0.id, 0), t0.id + '|' + l0.id + '#0');
  const ex = resolveQuestion(t0.id + '|' + l0.id + '#0');
  assert.deepStrictEqual(ex, l0.exercises[0]);
  assert.strictEqual(resolveQuestion('nope|x#0'), null);
  assert.strictEqual(resolveQuestion(t0.id + '|' + l0.id + '#999'), null);
  /* resolveQuestion juga menerima bentuk lama "lessonId#idx" bila topik diketahui */
  assert.strictEqual(resolveQuestion('bukan-kunci'), null);
});

/* --- SRS: penjadwal ulangan berjarak (retensi ≥30 hari) --- */
t('srs: interval membesar 1→2→4→8→16→32 hari', () => {
  assert.deepStrictEqual(SRS.SRS_INTERVALS, [1, 2, 4, 8, 16, 32]);
  for (let b = 1; b < SRS.SRS_INTERVALS.length; b++) {
    assert.ok(SRS.SRS_INTERVALS[b] > SRS.SRS_INTERVALS[b - 1], 'interval tak membesar di ' + b);
  }
  assert.strictEqual(SRS.intervalFor(0), SRS.DAY_MS);
  assert.ok(SRS.intervalFor(99) <= SRS.SRS_INTERVALS[SRS.SRS_MAX_BOX] * SRS.DAY_MS, 'kotak di-clamp');
});
t('srs: grade benar menaikkan kotak & menjadwalkan mundur; salah mereset', () => {
  const now = 1_000_000_000_000;
  let s = SRS.newSched();
  s = SRS.schedule(s, 'a', 1, now);
  assert.strictEqual(s.a.box, 0);
  assert.strictEqual(s.a.due, now + SRS.DAY_MS);
  s = SRS.schedule(s, 'a', 1, now + SRS.DAY_MS);
  assert.strictEqual(s.a.box, 1);
  assert.strictEqual(s.a.due, now + SRS.DAY_MS + 2 * SRS.DAY_MS);
  assert.strictEqual(s.a.reps, 2);
  s = SRS.schedule(s, 'a', 0, now + 5 * SRS.DAY_MS);
  assert.strictEqual(s.a.box, 0, 'salah → reset kotak');
  assert.strictEqual(s.a.lapses, 1);
  assert.strictEqual(s.a.due, now + 5 * SRS.DAY_MS + SRS.DAY_MS);
});
t('srs: schedule murni (tak memutasi input) & idempoten', () => {
  const now = 5_000;
  const base = SRS.newSched();
  const a = SRS.schedule(base, 'x', 1, now);
  const b = SRS.schedule(base, 'x', 1, now);
  assert.deepStrictEqual(a, b, 'panggilan sama → state sama');
  assert.strictEqual(Object.keys(base).length, 0, 'input tak boleh dimutasi');
});
t('srs: dueItems ambil overdue saja; soal baru tidak masuk ulangan', () => {
  const now = 1_000_000;
  let s = SRS.newSched();
  s = SRS.schedule(s, 'a', 1, now - 5 * SRS.DAY_MS); /* sudah lewat jauh */
  s = SRS.schedule(s, 'b', 1, now - 1 * SRS.DAY_MS); /* baru lewat */
  s = SRS.schedule(s, 'c', 1, now);                   /* jatuh tempo besok */
  const bank = ['a', 'b', 'c', 'd']; /* d = baru (belum pernah dijadwalkan) */
  const due = SRS.dueItems(bank, s, now);
  assert.deepStrictEqual(due, ['a', 'b'], 'urut overdue terlama dulu; c belum due; d belum dipelajari');
  assert.strictEqual(SRS.dueCount(bank, s, now), 2);
});
t('srs: grade hampir benar (2) = repeat: kotak tetap, due besok', () => {
  const now = 1_000_000;
  let s = SRS.newSched();
  s = SRS.schedule(s, 'x', 1, now - SRS.DAY_MS); /* kotak 0 */
  const before = s.x.box;
  s = SRS.schedule(s, 'x', 2, now); /* hampir benar */
  assert.strictEqual(s.x.box, before, 'kotak tidak naik & tidak reset');
  assert.ok(s.x.due - now <= SRS.DAY_MS, 'due maksimal besok');
  assert.strictEqual(SRS.gradeFromResult(2), 2, 'grade 2 lolos');
});
t('srs: gradeFromResult benar→1, salah→0', () => {
  assert.strictEqual(SRS.gradeFromResult(true), 1);
  assert.strictEqual(SRS.gradeFromResult(false), 0);
});
t('srs: toJSON/fromJSON round-trip + tolak data korup', () => {
  const now = 42;
  let s = SRS.newSched();
  s = SRS.schedule(s, 'k1', 1, now);
  s = SRS.schedule(s, 'k2', 0, now);
  const json = JSON.stringify(SRS.toJSON(s));
  const back = SRS.fromJSON(json);
  assert.ok(back, 'round-trip valid');
  assert.strictEqual(back.k1.box, 0);
  assert.strictEqual(back.k2.lapses, 1);
  [null, undefined, '', 'bukan-json', {}, { version: 999 }, { version: 1 }, { version: 1, items: [] }].forEach((bad) => {
    assert.strictEqual(SRS.fromJSON(bad), null, 'harus ditolak: ' + JSON.stringify(bad));
  });
  /* entri korup di dalam items dibuang, sisanya tetap lolos */
  const mixed = { version: 1, items: { good: { box: 2, due: 9, last: 1, reps: 3, lapses: 0 }, bad: { box: 'x' } } };
  const cleaned = SRS.fromJSON(mixed);
  assert.ok(cleaned && cleaned.good && !cleaned.bad, 'entri korup dibuang');
});
t('srs: isScheduled/isDue/intervalFor aman utk input asing', () => {
  const s = SRS.newSched();
  assert.strictEqual(SRS.isScheduled(s, 'x'), false);
  assert.strictEqual(SRS.isDue(s, 'x', 0), false, 'belum terjadwal = BUKAN due (masih milik step belajar)');
  s.x = { box: 0, due: 100, last: 0, reps: 1, lapses: 0 };
  assert.strictEqual(SRS.isDue(s, 'x', 50), false);
  assert.strictEqual(SRS.isDue(s, 'x', 100), true);
  assert.strictEqual(SRS.intervalFor(-5), SRS.DAY_MS, 'kotak negatif di-clamp ke 0');
  assert.strictEqual(SRS.intervalFor('x'), SRS.DAY_MS, 'kotak bukan angka → 1 hari');
});

/* --- Robot companion (Bibit) --- */
t('robot: setiap mood valid menghasilkan SVG well-formed', () => {
  ROBOT_MOODS.forEach((m) => {
    const svg = robotSVG(m);
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'), m + ' tidak utuh');
    const open = (svg.match(/<svg/g) || []).length;
    const close = (svg.match(/<\/svg>/g) || []).length;
    assert.strictEqual(open, close, m + ' tag svg tidak seimbang');
    assert.ok(svg.includes('data-mood="' + m + '"'), m + ' mood tidak tertulis');
  });
});
t('robot: mood tak dikenal → fallback idle (bukan crash)', () => {
  const svg = robotSVG('ngawur');
  assert.ok(svg.includes('data-mood="idle"'));
});
t('robot: tiap mood punya markup mata & mulut', () => {
  ROBOT_MOODS.forEach((m) => {
    const svg = robotSVG(m);
    assert.ok(svg.includes('robot__eyes'), m + ' tanpa eyes');
    assert.ok(svg.includes('robot__mouth'), m + ' tanpa mouth');
  });
});
t('robot: say deterministik + non-empty untuk tiap konteks', () => {
  ['greet', 'start', 'correct', 'wrong', 'lost-heart', 'done', 'streak', 'idle-home', 'idle-topic', 'idle-lesson', 'wake', 'tap', 'face-thinking', 'type-code'].forEach((c) => {
    const a = robotSay(c, 3);
    const b = robotSay(c, 3);
    assert.ok(a && a.length > 0, c + ' kosong');
    assert.strictEqual(a, b, c + ' tidak deterministik');
  });
});
t('robot: say konteks tak dikenal → fallback aman', () => {
  assert.ok(robotSay('entah', 0).length > 0);
});
t('robot: react memetakan hasil latihan → mood', () => {
  assert.strictEqual(robotReact({ phase: 'done' }), 'celebrate');
  assert.strictEqual(robotReact({ correct: true }), 'happy');
  assert.strictEqual(robotReact({ correct: false }), 'thinking');
  assert.strictEqual(robotReact({ correct: false, hearts: 0 }), 'sad');
  assert.strictEqual(robotReact(null), 'idle');
});

/* --- Robot head kanvas (port robot-heads) --- */
t('head: 9 state robot-heads terdaftar', () => {
  assert.deepStrictEqual(ROBOT_STATES, [
    'idle', 'thinking', 'searching', 'listening', 'speaking',
    'working', 'happy', 'error', 'sleeping',
  ]);
});
t('head: stateFromMood menutup semua mood valid', () => {
  ROBOT_MOODS.forEach((m) => assert.ok(ROBOT_STATES.includes(stateFromMood(m)), m + ' → state tak valid'));
});
t('head: stateFromMood fallback idle utk input asing', () => {
  assert.strictEqual(stateFromMood('ngawur'), 'idle');
  assert.strictEqual(stateFromMood(undefined), 'idle');
});
t('head: ledMatrixFor — grid 14×22, float 0..1, deterministik', () => {
  ROBOT_STATES.forEach((s) => {
    const a = ledMatrixFor(s);
    const b = ledMatrixFor(s);
    assert.strictEqual(a.length, 14, s + ' rows');
    a.forEach((row) => assert.strictEqual(row.length, 22, s + ' cols'));
    a.forEach((row) => row.forEach((v) => assert.ok(v >= 0 && v <= 1, s + ' nilai=' + v)));
    assert.deepStrictEqual(a, b, s + ' tidak deterministik');
  });
});
t('head: tiap state punya LED menyala (bukan matriks kosong)', () => {
  ROBOT_STATES.forEach((s) => {
    const lit = ledMatrixFor(s).flat().filter((v) => v > 0.02).length;
    assert.ok(lit > 0, s + ' tanpa LED');
  });
});
t('head: state tak dikenal di ledMatrixFor → fallback idle (tak crash)', () => {
  const g = ledMatrixFor('entah');
  assert.strictEqual(g.length, 14);
  assert.strictEqual(g[0].length, 22);
  assert.ok(g.flat().some((v) => v > 0.02));
});
t('head: mountRobotHead aman dipanggil tanpa DOM (Node)', () => {
  assert.strictEqual(mountRobotHead(null), null);
  assert.strictEqual(mountRobotHead({ appendChild: function () {} }), null);
});

/* --- Animasi head: mesin gerak murni (port robot-heads, tiap state hidup) --- */
t('motion: tiap state robot-heads punya tempo animasi sendiri', () => {
  ROBOT_STATES.forEach((s) => {
    const m = _rhMotionFor(s);
    assert.ok(m && typeof m === 'object', s + ' tanpa motion');
    ['blink', 'glance', 'mouth', 'scan', 'bob', 'hop', 'shake', 'zzz'].forEach((k) =>
      assert.ok(Number.isFinite(m[k]) && m[k] >= 0, s + '.' + k + ' tak valid: ' + m[k]));
  });
  assert.notStrictEqual(RH_MOTION.idle.blink, RH_MOTION.happy.blink, 'tempo tak boleh seragam semua');
});
t('motion: state tak dikenal → tempo idle, tak crash', () => {
  assert.strictEqual(_rhMotionFor('entah'), RH_MOTION.idle);
  assert.strictEqual(_rhMotionFor(undefined), RH_MOTION.idle);
});
t('motion: _rhFrame deterministik + nilai terbatas (blink 0..1, glance/mouth integer)', () => {
  ROBOT_STATES.forEach((s) => {
    [0, 500, 1234, 9999].forEach((t) => {
      const a = _rhFrame(s, t, 0.37), b = _rhFrame(s, t, 0.37);
      assert.deepStrictEqual(a, b, s + '@' + t + ' harus deterministik');
      assert.ok(a.blink >= 0 && a.blink <= 1, s + ' blink=' + a.blink);
      assert.ok([-1, 0, 1].includes(a.glance), s + ' glance=' + a.glance);
      assert.ok([-1, 0, 1].includes(a.mouth), s + ' mouth=' + a.mouth);
      assert.ok(a.scan >= 0 && a.scan <= 22, s + ' scan=' + a.scan);
      assert.ok(a.prog >= 0 && a.prog <= 1, s + ' prog=' + a.prog);
      assert.ok(a.zzz >= 0 && a.zzz <= 1, s + ' zzz=' + a.zzz);
    });
  });
});
t('motion: idle berkedip (blink pernah < 1), happy tidak (mata ^^ tetap)', () => {
  let idleBlinked = false;
  for (let t = 0; t <= 4000; t += 20) if (_rhFrame('idle', t, 0.1).blink < 0.9) { idleBlinked = true; break; }
  assert.ok(idleBlinked, 'idle harus pernah berkedip');
  for (let t = 0; t <= 4000; t += 20) assert.strictEqual(_rhFrame('happy', t, 0.1).blink, 1, 'happy tak boleh kedip');
});
t('motion: scan (searching) bergerak lintasi kolom; overlay only where expected', () => {
  const a = _rhFrame('searching', 0, 0), b = _rhFrame('searching', 500, 0);
  assert.notStrictEqual(a.scan, b.scan, 'berkas scan harus bergerak');
  assert.strictEqual(_rhMotionFor('idle').scan, 0, 'idle tanpa scan');
  assert.strictEqual(_rhMotionFor('sleeping').zzz, 1, 'sleeping punya z');
});
t('motion: _rhHash deterministik, rentang 0..1, beda antar state', () => {
  ROBOT_STATES.forEach((s) => {
    const h = _rhHash(s);
    assert.ok(h >= 0 && h < 1, s + ' hash=' + h);
    assert.strictEqual(h, _rhHash(s), s + ' tak deterministik');
  });
  assert.notStrictEqual(_rhHash('idle'), _rhHash('happy'));
  assert.ok(_rhHash(null) >= 0 && _rhHash(null) < 1);
});
t('motion: tiap state punya warna LED (dibocorkan untuk inspeksi)', () => {
  ROBOT_STATES.forEach((s) => assert.ok(/^#/.test(RH_COLORS[s]), s + ' tanpa warna: ' + RH_COLORS[s]));
});

/* --- Wajah LED per state (pola khas robot-heads) --- */
const _lit = (g) => g.flat().filter((v) => v > 0.05).length;
t('face: dimensi 22×14 utk semua state + deterministik', () => {
  ROBOT_STATES.forEach((s) => {
    const g = _rhFaceGrid(s, { time: 0.3, seed: 0, side: 1 });
    assert.strictEqual(g.length, 14, s + ' rows');
    g.forEach((row) => assert.strictEqual(row.length, 22, s + ' cols'));
    assert.deepStrictEqual(g, _rhFaceGrid(s, { time: 0.3, seed: 0, side: 1 }), s + ' tak deterministik');
  });
});
t('face: happy = dua mata ^ + senyum, bukan X', () => {
  const g = _rhFaceGrid('happy', { time: 0, seed: 0, side: 1 });
  assert.ok(g[5][8] === 0, 'happy tak boleh punya mata blok di kolom 8');
  const row8 = g[8].concat(g[7]); /* pupil kiri/kanan kemungkinan bergeser 1 baris oleh bob */
  assert.ok(row8.some((v) => v > 0), 'happy harus ada mata ^');
  const smileRow = 11;
  assert.ok(g[smileRow].slice(8, 15).some((v) => v > 0), 'happy harus ada senyum');
});
t('face: error = X X, tidak ada blok mata solid; tidur = z naik + mata pejam', () => {
  const e = _rhFaceGrid('error', { time: 0.2, seed: 0, side: 1 });
  assert.ok(_lit(e) > 0, 'error tanpa LED');
  const sl = _rhFaceGrid('sleeping', { time: 1.0, seed: 0, side: 1 });
  const zCols = [16, 17, 18, 19, 20, 21];
  assert.ok(zCols.some((x) => sl.slice(0, 5).some((row) => row[x] > 0.05)), 'tidur tanpa huruf z');
});
t('face: speaking = mulut (baris bawah) bergerak mengikuti waktu', () => {
  const a = _rhFaceGrid('speaking', { time: 0.2, seed: 0, side: 1 }).slice(10);
  const b = _rhFaceGrid('speaking', { time: 1.1, seed: 0, side: 1 }).slice(10);
  assert.notDeepStrictEqual(a, b, 'mulut speaking harus bergerak');
});
t('face: searching = berkas scan bergerak lintasi kolom', () => {
  const colAt = (t) => {
    const g = _rhFaceGrid('searching', { time: t, seed: 0, side: 1 });
    const beam = (Math.sin(t * 1.6 + 0.4) * 0.5 + 0.5) * 21;
    const x = Math.max(0, Math.min(21, Math.round(beam)));
    return g.slice(1, 13).filter((row) => row[x] > 0.05).length;
  };
  assert.ok(colAt(0) > 0, 'scan harus menyala di kolom berkas');
  assert.ok(colAt(0.5) > 0, 'scan harus menyala di kolom berkas (t lain)');
  const g0 = _rhFaceGrid('searching', { time: 0, seed: 0, side: 1 });
  const g1 = _rhFaceGrid('searching', { time: 0.6, seed: 0, side: 1 });
  assert.notDeepStrictEqual(g0, g1, 'berkas scan harus bergerak');
});

/* --- Model ekspresi (softmax regression + SGD) --- */
t('expr: 9 kelas = state robot-heads; vektor fitur seragam', () => {
  assert.deepStrictEqual(EXPR_STATES, ROBOT_STATES);
  assert.strictEqual(EXPR_FEATURES[0], 'bias');
  assert.strictEqual(EXPR_FEATURES.length, 14);
});
t('expr: exprFeatures deterministik + nilai terbatas 0..1', () => {
  const sig = { correct: 1, hearts: 0.66, progress: 0.5, streak: 99, firstTry: 7, fast: 0.3 };
  const a = exprFeatures(sig);
  const b = exprFeatures(sig);
  assert.deepStrictEqual(a, b);
  a.forEach((v) => assert.ok(v >= 0 && v <= 1, 'fitur di luar 0..1: ' + v));
  assert.strictEqual(a[0], 1, 'bias harus 1');
});
t('expr: exprFeatures aman utk input kosong/asing', () => {
  const a = exprFeatures(null);
  assert.strictEqual(a.length, EXPR_FEATURES.length);
  assert.ok(a.every((v) => Number.isFinite(v)));
});
t('expr: exprFeatures memetakan firstTry/fast persis di indeksnya', () => {
  const f = exprFeatures({ correct: 1, firstTry: 1, fast: 0.5 });
  assert.strictEqual(f[EXPR_FEATURES.indexOf('firstTry')], 1);
  assert.strictEqual(f[EXPR_FEATURES.indexOf('fast')], 0.5);
  const g = exprFeatures({ correct: 1 });
  assert.strictEqual(g[EXPR_FEATURES.indexOf('firstTry')], 0, 'absen → 0');
  assert.strictEqual(g[EXPR_FEATURES.indexOf('heartLo')], 1, 'heartLo = 1 - default hearts');
});
t('expr: exprLabelIndex memetakan sinyal → kelas valid', () => {
  [
    { correct: true, hearts: 1 },
    { wrong: true, hearts: 0.66 },
    { hearts: 0 },
    { lesson: true, progress: 1 },
    { pick: true },
    { nav: true },
    { tap: true },
    {},
  ].forEach((sig) => {
    const yi = exprLabelIndex(sig);
    assert.ok(Number.isInteger(yi) && yi >= 0 && yi < EXPR_STATES.length, JSON.stringify(sig) + ' → ' + yi);
  });
  assert.strictEqual(EXPR_STATES[exprLabelIndex({ correct: true, hearts: 1 })], 'happy');
  assert.strictEqual(EXPR_STATES[exprLabelIndex({ wrong: true, hearts: 0.66 })], 'thinking');
  assert.strictEqual(EXPR_STATES[exprLabelIndex({ hearts: 0 })], 'error');
  assert.strictEqual(EXPR_STATES[exprLabelIndex({ lesson: true, progress: 1 })], 'happy');
  assert.strictEqual(EXPR_STATES[exprLabelIndex({ nav: true })], 'searching');
  assert.strictEqual(EXPR_STATES[exprLabelIndex({ tap: true })], 'speaking');
});
t('expr: model baru → probs seragam & normal (jumlah ~1)', () => {
  const m = createExpressionModel();
  const p = exprProbs(m, { correct: true, hearts: 1 });
  assert.strictEqual(p.length, EXPR_STATES.length);
  const sum = p.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(sum - 1) < 1e-6, 'jumlah=' + sum);
  p.forEach((v) => assert.ok(v > 0 && v < 1, 'p=' + v));
  assert.ok(Math.abs(p[0] - 1 / EXPR_STATES.length) < 1e-6, 'harus seragam');
});
t('expr: SGD menurunkan loss rata-rata & menaikkan peluang kelas benar', () => {
  const m = createExpressionModel();
  const x = exprFeatures({ correct: true, hearts: 1, progress: 0.5, n: 0.2 });
  const yi = EXPR_STATES.indexOf('happy');
  const first = exprLearn(m, x, yi, 0.3).loss;
  let last = first;
  for (let i = 0; i < 300; i++) last = exprLearn(m, x, yi, 0.3).loss; /* konvergen → loss kecil */
  assert.ok(last < first, 'loss tidak turun: ' + first + ' → ' + last);
  assert.ok(last < 0.05, 'loss akhir masih besar: ' + last);
  const p = exprProbs(m, { correct: true, hearts: 1, progress: 0.5, n: 0.2 });
  assert.strictEqual(EXPR_STATES[p.indexOf(Math.max.apply(null, p))], 'happy');
  assert.ok(p[yi] > 0.6, 'peluang kelas benar terlalu kecil: ' + p[yi]);
});
t('expr: model belajar membedakan sinyal benar vs salah (bukan satu kelas menang selalu)', () => {
  const m = createExpressionModel();
  const xs = { correct: exprFeatures({ correct: true, hearts: 1 }), wrong: exprFeatures({ wrong: true, hearts: 0.66 }) };
  const yCorrect = EXPR_STATES.indexOf('happy');
  const yWrong = EXPR_STATES.indexOf('thinking');
  for (let i = 0; i < 200; i++) { exprLearn(m, xs.correct, yCorrect, 0.3); exprLearn(m, xs.wrong, yWrong, 0.3); }
  const topCorrect = EXPR_STATES[exprProbs(m, { correct: true, hearts: 1 }).indexOf(Math.max.apply(null, exprProbs(m, { correct: true, hearts: 1 })))];
  const topWrong = EXPR_STATES[exprProbs(m, { wrong: true, hearts: 0.66 }).indexOf(Math.max.apply(null, exprProbs(m, { wrong: true, hearts: 0.66 })))];
  assert.strictEqual(topCorrect, 'happy');
  assert.strictEqual(topWrong, 'thinking');
});
t('expr: bobot tetap finite walau dilatih ribuan kali (tak overflow)', () => {
  const m = createExpressionModel();
  const sigs = [
    { correct: true, hearts: 1, n: 0.1 },
    { wrong: true, hearts: 0.33, n: 0.8 },
    { hearts: 0, n: 0.9 },
    { lesson: true, progress: 1, n: 1 },
    { pick: true, n: 0.4 },
  ];
  for (let i = 0; i < 2000; i++) {
    const s = sigs[i % sigs.length];
    exprLearn(m, exprFeatures(s), exprLabelIndex(s));
  }
  m.W.forEach((row) => row.forEach((w) => assert.ok(Number.isFinite(w), 'bobot non-finite: ' + w)));
});
t('expr: pickExpression selalu mengembalikan state valid', () => {
  const m = createExpressionModel();
  m.W[0][0] = 6; /* dorong bias kelas 0 biar dominan */
  for (let i = 0; i < 200; i++) {
    assert.ok(EXPR_STATES.includes(pickExpression(m, { correct: true, hearts: 1 }, Math.random, null)));
  }
});
t('expr: pickExpression menghindari state yang barusan tampil', () => {
  const m = createExpressionModel();
  const sig = { correct: true, hearts: 1 };
  let repeat = 0;
  for (let i = 0; i < 200; i++) {
    if (pickExpression(m, sig, Math.random, 'idle') === 'idle') repeat++;
  }
  assert.ok(repeat < 20, 'terlalu sering mengulang "idle": ' + repeat + '/200');
});
t('expr: pickExpression aman tanpa model (uniform)', () => {
  assert.ok(EXPR_STATES.includes(pickExpression(null, { nav: true }, () => 0.5, null)));
});
t('expr: restore menolak data korup, menerima round-trip', () => {
  [null, undefined, '', 'bukan-json', {}, { W: [] }, { W: [[1, 2]] }, 42].forEach((bad) => {
    assert.strictEqual(restoreExpressionModel(bad), null, 'harus ditolak: ' + JSON.stringify(bad));
  });
  const m = createExpressionModel();
  exprLearn(m, exprFeatures({ correct: true, hearts: 1 }), 0);
  const back = restoreExpressionModel(JSON.stringify(m));
  assert.ok(back, 'round-trip harus valid');
  assert.strictEqual(back.n, m.n);
  assert.deepStrictEqual(back.W, m.W);
});
t('expr: stateToMood menutup semua state → mood valid', () => {
  EXPR_STATES.forEach((s) => assert.ok(ROBOT_MOODS.includes(stateToMood(s)), s + ' → mood tak valid'));
  assert.strictEqual(stateToMood('error'), 'sad');
  assert.strictEqual(stateToMood('happy'), 'celebrate');
});

/* --- store: migrasi path & prefers-reduced-motion (butuh stub DOM/localStorage) --- */
const mem = {};
globalThis.localStorage = {
  getItem: (k) => (k in mem ? mem[k] : null),
  setItem: (k, v) => { mem[k] = String(v); },
  removeItem: (k) => { delete mem[k]; },
};
let osReduced = false;
globalThis.window = { matchMedia: () => ({ matches: osReduced }) };
const htmlClasses = new Set();
globalThis.document = {
  documentElement: {
    classList: { toggle: (c, on) => { if (on) htmlClasses.add(c); else htmlClasses.delete(c); } },
  },
};
const {
  initStore, dumpState, isMotionEnabled, setBuddySize, getState,
  getSession, currentExercise, stepStart, answerCheck, topicNodes, isLessonDone,
  lessonRetryCurrent,
  buddyFace, buddyDump, onBuddyPet, onBuddySpam, onBuddyRecover,
  isFavorite, toggleFavorite, favoriteTopicIds, orderedTopicIds,
} = await import('./src/store.js');

t('store: path tersimpan dimigrasi, bukan direset (id usang dibuang, topik baru ditambah)', () => {
  localStorage.setItem('codeduo_state_v1', JSON.stringify({ version: 1, path: ['css', 'topik-hantu', 'html'], progress: {} }));
  initStore();
  const p = (() => {
    const log = console.log; console.log = () => {};
    try { return dumpState().persisted.path; } finally { console.log = log; }
  })();
  assert.deepStrictEqual(p.slice(0, 2), ['css', 'html'], 'urutan lama harus dipertahankan: ' + p);
  assert.strictEqual(p.length, CURRICULUM.length);
  assert.strictEqual(new Set(p).size, CURRICULUM.length, 'tak boleh ada duplikat: ' + p);
});
t('store: progres satu blok bahasa tidak menandai topik bahasa lain selesai', () => {
  /* React dan Next.js kini topik terpisah: menyelesaikan satu pelajaran React
   * tidak boleh menandai pelajaran Next.js (atau topik lain) selesai. */
  const reactSteps = topicNodes('react').filter((node) => node.kind === 'step');
  const target = reactSteps[0];
  assert.ok(target, 'step React harus tersedia');
  localStorage.setItem('codeduo_state_v1', JSON.stringify({
    version: 1,
    path: CURRICULUM.map((topic) => topic.id),
    progress: { react: { done: [target.id] } },
  }));
  initStore();
  assert.strictEqual(isLessonDone('react', target.lessonId), true);
  assert.strictEqual(isLessonDone('nextjs', target.lessonId), false);
  assert.strictEqual(isLessonDone('web', target.lessonId), false);
});
t('store: prefers-reduced-motion OS dihormati; pilihan eksplisit user menang', () => {
  localStorage.removeItem('codeduo_state_v1');
  osReduced = true;
  initStore();
  assert.strictEqual(isMotionEnabled(), false, 'OS minta hemat gerakan → harus statis');
  assert.ok(htmlClasses.has('reduced-motion') && !htmlClasses.has('motion-enabled'), 'kelas CSS statis');
  localStorage.setItem('codeduo_motion', 'enabled');
  initStore();
  assert.strictEqual(isMotionEnabled(), true, 'user memilih aktif → harus aktif');
  assert.ok(htmlClasses.has('motion-enabled'));
  osReduced = false;
  localStorage.removeItem('codeduo_motion');
  initStore();
  assert.strictEqual(isMotionEnabled(), true, 'default tanpa sinyal OS → aktif');
});
t('store: ukuran Bibit tersimpan dan divalidasi saat memuat state', () => {
  setBuddySize('large');
  assert.strictEqual(getState().buddySize, 'large');
  assert.strictEqual(JSON.parse(localStorage.getItem('codeduo_state_v1')).buddySize, 'large');
  initStore();
  assert.strictEqual(getState().buddySize, 'large');

  const saved = JSON.parse(localStorage.getItem('codeduo_state_v1'));
  saved.buddySize = 'giant';
  localStorage.setItem('codeduo_state_v1', JSON.stringify(saved));
  initStore();
  assert.strictEqual(getState().buddySize, 'medium');
});

/* Regresi: dulu wajah Bibit sempat bertahan senyum saat dispam karena mood "celebrate"
 * dari elusan/tap sebelumnya menang atas state error. Spam harus selalu menang. */
t('Bibit: spam memaksa wajah error walau sebelumnya sedang senang', () => {
  initStore();
  onBuddyPet();
  assert.strictEqual(buddyFace(), 'happy', 'prasyarat: elusan membuat Bibit senang');
  onBuddySpam();
  assert.strictEqual(buddyFace(), 'error', 'spam harus langsung tampil error');
  assert.strictEqual(buddyDump().mood, 'sad', 'mood spam tidak boleh celebrate/happy');
  onBuddyRecover();
  assert.strictEqual(buddyFace(), 'idle', 'setelah pulih kembali idle');
});

/* --- store: favorit topik (muncul paling atas di Home) --- */
t('store: favorit topik tersimpan, tampil paling atas, dan data korup dibersihkan', () => {
  localStorage.setItem('codeduo_state_v1', JSON.stringify({ version: 1, path: ['html', 'css', 'js'] }));
  initStore();
  assert.deepEqual(favoriteTopicIds(), [], 'awal tanpa favorit');
  assert.deepEqual(orderedTopicIds().slice(0, 3), ['html', 'css', 'js'], 'tanpa favorit = urutan jalur');

  assert.strictEqual(toggleFavorite('js'), true);
  assert.strictEqual(isFavorite('js'), true);
  assert.strictEqual(orderedTopicIds()[0], 'js', 'favorit harus di urutan pertama');
  assert.deepEqual(JSON.parse(localStorage.getItem('codeduo_state_v1')).favorites, ['js'], 'favorit ikut tersimpan');

  initStore();
  assert.strictEqual(isFavorite('js'), true, 'favorit bertahan setelah reload');
  assert.deepEqual(orderedTopicIds().slice(0, 2), ['js', 'html']);

  assert.strictEqual(toggleFavorite('topik-hantu'), false, 'id bukan topik kurikulum ditolak');
  assert.strictEqual(toggleFavorite('js'), false, 'toggle kedua = lepas favorit');
  assert.strictEqual(isFavorite('js'), false);
  assert.deepEqual(orderedTopicIds().slice(0, 3), ['html', 'css', 'js'], 'urutan pulih setelah favorit dilepas');

  localStorage.setItem('codeduo_state_v1', JSON.stringify({
    version: 1,
    path: ['html', 'js'],
    favorites: ['js', 'js', 'hantu', 42],
  }));
  initStore();
  assert.deepEqual(favoriteTopicIds(), ['js'], 'duplikat & id asing dibuang');
  assert.deepEqual(orderedTopicIds().slice(0, 2), ['js', 'html']);
});

globalThis.location = { hash: '#/' };
const failedCodeKey = questionKey('js', 'js-1', 9);
const failedCodeNode = topicNodes('js').find((node) => node.questionIds.includes(failedCodeKey));
stepStart('js', failedCodeNode.id);
const failedSession = getSession();
failedSession.order[failedSession.pos] = failedSession.exercises.findIndex((entry) => entry.key === failedCodeKey);
failedSession.hearts = 1;
const failedCodeExercise = currentExercise();
const finalWrongAnswer = `function ${failedCodeExercise.fn}(){ return null; }`;
const finalWrongResult = await answerCheck(finalWrongAnswer);
t('store: saat nyawa habis, soal terakhir menyimpan alasan dan pembahasan', () => {
  assert.strictEqual(finalWrongResult.result.failed, true);
  assert.strictEqual(failedSession.phase, 'failed');
  assert.ok(failedSession.lastResult.message);
  assert.strictEqual(failedSession.lastResult.explain, failedCodeExercise.explain);
  assert.strictEqual(failedSession.lastInput, finalWrongAnswer);
});

/* --- store: "COBA LAGI" tidak mengisi otomatis jawaban lama --- */
function findStepWithType(type) {
  for (const topic of CURRICULUM) {
    for (const node of topicNodes(topic.id)) {
      if (node.kind !== 'step') continue;
      stepStart(topic.id, node.id);
      const s = getSession();
      const idx = s.exercises.findIndex((e) => e.ex && e.ex.type === type);
      if (idx >= 0) return { session: s, idx };
    }
  }
  return null;
}

const fillHit = findStepWithType('fill');
assert.ok(fillHit, 'kurikulum harus punya soal tipe fill');
fillHit.session.order[fillHit.session.pos] = fillHit.idx;
fillHit.session.lastInput = 'jawaban-lama';
fillHit.session.phase = 'feedback';
fillHit.session.lastResult = { correct: false, close: true, retryable: true, chancesLeft: 1 };
lessonRetryCurrent();
t('store: COBA LAGI mengosongkan isian lama & menaikkan retryToken (body remount)', () => {
  assert.strictEqual(fillHit.session.lastInput, null, 'jawaban lama tidak boleh terisi otomatis');
  assert.strictEqual(fillHit.session.retryToken, 1, 'retryToken harus berubah agar input remount');
  assert.strictEqual(fillHit.session.phase, 'run');
});

const codeHit = findStepWithType('code');
assert.ok(codeHit, 'kurikulum harus punya soal tipe code');
codeHit.session.order[codeHit.session.pos] = codeHit.idx;
codeHit.session.lastInput = 'function latihan() { return 1; }';
codeHit.session.phase = 'feedback';
codeHit.session.lastResult = { correct: false, close: true, retryable: true, chancesLeft: 1 };
lessonRetryCurrent();
t('store: COBA LAGI mempertahankan kode murid agar bisa diperbaiki', () => {
  assert.strictEqual(codeHit.session.lastInput, 'function latihan() { return 1; }');
  assert.strictEqual(codeHit.session.retryToken, 1);
});

/* --- runner kode: jalur sinkron di Node (tanpa Worker) --- */
const { runCodeCheck } = await import('./src/lib/codeRunner.js');
const okRun = await runCodeCheck('function add(a, b) { return a + b; }', {
  fnName: 'add',
  tests: [{ args: [2, 3], expected: 5 }],
});
const badRun = await runCodeCheck('function add(a, b) { return a - b; }', {
  fnName: 'add',
  tests: [{ args: [2, 3], expected: 5 }],
});
t('runner: tanpa Worker (Node) jalur sinkron memberi hasil sama seperti checkCode', () => {
  assert.strictEqual(okRun.correct, true);
  assert.strictEqual(badRun.correct, false);
  assert.strictEqual(badRun.reason, 'wrong-output');
});

/* --- runner kode: worker + timeout (loop tak berujung tidak menggantung) --- */
globalThis.window = { matchMedia: () => ({ matches: false }) };
let terminated = false;
globalThis.Worker = class {
  constructor() { this.onmessage = null; this.onerror = null; terminated = false; }
  postMessage() { /* sengaja bisu: mensimulasikan kode murid yang tak pernah selesai */ }
  terminate() { terminated = true; }
};
const timeoutResult = await runCodeCheck('function f() { while (true) {} }', { fnName: 'f', tests: [] }, 40);
t('runner: kode yang menggantung di-terminate & dianggap "hampir benar" (tanpa -1 nyawa)', () => {
  assert.strictEqual(timeoutResult.correct, false);
  assert.strictEqual(timeoutResult.close, true, 'timeout tak boleh mengurangi nyawa');
  assert.ok(/kelamaan/.test(timeoutResult.message), 'pesan harus menjelaskan: ' + timeoutResult.message);
  assert.strictEqual(terminated, true, 'worker harus di-terminate');
});
delete globalThis.Worker;

/* --- Arduino: simulator sketsa, soal wiring, diagram SVG --- */
const { runSketch, checkSketch, transpileSketch, isPwmPin } = await import('./src/lib/arduino.js');
const { checkWiring } = await import('./src/lib/wiring.js');
const { circuitSVG } = await import('./src/lib/circuit.js');
const { CONTENT_ARDUINO } = await import('./content/arduino.js');

t('arduino: topik ada — 31 pelajaran (10/10/11) & 305 soal', () => {
  const topic = CURRICULUM.find((x) => x.id === 'arduino');
  assert.ok(topic, 'topik arduino hilang');
  assert.strictEqual(topic.name, 'Arduino');
  assert.strictEqual(topic.lessons.length, 31);
  const perLevel = { Dasar: 0, Menengah: 0, Advance: 0 };
  topic.lessons.forEach((l) => { perLevel[l.level] += 1; });
  assert.deepStrictEqual(perLevel, { Dasar: 10, Menengah: 10, Advance: 11 });
  assert.strictEqual(topic.lessons.reduce((n, l) => n + l.exercises.length, 0), 305);
});

t('arduino: simulator — Blink menyalakan pin 13 bergantian', () => {
  const r = runSketch('void setup(){pinMode(13,OUTPUT);}\nvoid loop(){digitalWrite(13,HIGH);delay(1000);digitalWrite(13,LOW);delay(1000);}', { durationMs: 1500 });
  assert.strictEqual(r.ok, true, r.error);
  assert.strictEqual(r.board.pins['13'].mode, 'OUTPUT');
  assert.ok(r.board.log.some((l) => l.type === 'digitalWrite' && l.value === 1));
  assert.ok(r.board.log.some((l) => l.type === 'digitalWrite' && l.value === 0));
});

t('arduino: simulator — analogWrite PWM 0..255 & map() potensio', () => {
  const r = runSketch('void setup(){pinMode(9,OUTPUT);}\nvoid loop(){int v=analogRead(A0);analogWrite(9,map(v,0,1023,0,255));delay(10);}', { durationMs: 200, analog: { A0: 1023 } });
  assert.strictEqual(r.ok, true, r.error);
  const pw = r.board.log.filter((l) => l.type === 'analogWrite');
  assert.ok(pw.length > 0 && pw[pw.length - 1].value === 255, 'A0 penuh → PWM 255');
});

t('arduino: simulator — INPUT_PULLUP membaca LOW saat tombol ditekan', () => {
  const sk = 'void setup(){pinMode(2,INPUT_PULLUP);Serial.begin(9600);}\nvoid loop(){if(digitalRead(2)==LOW){Serial.println("tekan");}delay(20);}';
  const tekan = runSketch(sk, { durationMs: 100, buttons: { 2: false } });
  const lepas = runSketch(sk, { durationMs: 100, buttons: { 2: true } });
  assert.ok(tekan.board.serial.includes('tekan'), 'harus mencetak saat ditekan');
  assert.strictEqual(lepas.board.serial.length, 0, 'tidak mencetak saat lepas');
});

t('arduino: simulator — millis() non-blocking & error Serial tanpa begin', () => {
  const r = runSketch('unsigned long prev=0;\nvoid setup(){pinMode(13,OUTPUT);Serial.begin(9600);}\nvoid loop(){if(millis()-prev>=500){prev=millis();digitalWrite(13,!digitalRead(13));Serial.println(prev);}}', { durationMs: 1600 });
  assert.ok(r.board.serial.length >= 2, 'millis harus maju: ' + JSON.stringify(r.board.serial));
  const noBegin = runSketch('void setup(){pinMode(13,OUTPUT);}\nvoid loop(){Serial.println("x");delay(10);}', { durationMs: 50 });
  assert.ok(noBegin.ok, 'tetap jalan');
  assert.ok(noBegin.board.errors.some((e) => /Serial\.begin/.test(e)), 'beri tahu Serial.begin belum dipanggil');
});

t('arduino: simulator — analogWrite di pin non-PWM dilaporkan sebagai kesalahan', () => {
  const r = checkSketch('void setup(){pinMode(7,OUTPUT);}\nvoid loop(){analogWrite(7,128);delay(10);}', { pwm: { pin: 7, eq: 128 } });
  assert.strictEqual(r.correct, false);
  assert.ok(/PWM/.test(r.message), r.message);
  assert.strictEqual(isPwmPin(9), true);
  assert.strictEqual(isPwmPin(7), false);
});

t('arduino: checkSketch menolak starter kosong & menerima solusi sah', () => {
  CONTENT_ARDUINO[0].lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'code' || ex.sim !== 'arduino') return;
      const where = lesson.id + '#' + i;
      const expect = Object.assign({}, ex.expect, { simOptions: ex.simOptions });
      assert.strictEqual(checkSketch(ex.starter || '', expect).correct, false, where + ': starter harus gagal');
      const ok = checkSketch(ex.solution, expect);
      assert.strictEqual(ok.correct, true, where + ': solusi harus lulus — ' + ok.message);
    });
  });
});

t('arduino: transpiler — tipe C++ (int/float/bool), #define, array, fungsi', () => {
  const res = transpileSketch('int a = 1;\nfloat b = 2.5;\nbool c = true;\n#define LED 13\nint arr[3] = {1,2,3};\nint duaKali(int x){ return x*2; }');
  const code = res.code;
  assert.ok(!/\bint\s+a\b/.test(code), 'int harus hilang: ' + code);
  assert.ok(!/\bfloat\s+b\b/.test(code), 'float harus hilang');
  assert.ok(!/\bbool\s+c\b/.test(code), 'bool harus hilang');
  assert.strictEqual(res.defines.LED, '13', '#define harus tercatat');
  /* #define dipakai sebagai variabel runtime; substitusi terjadi saat namanya
   * benar-benar dipakai di badan sketsa. */
  const used = transpileSketch('#define LED 13\nvoid setup(){pinMode(LED, OUTPUT);}').code;
  assert.ok(used.includes('pinMode(13,'), '#define harus disubstitusi saat dipakai: ' + used);
  assert.ok(code.includes('[1,2,3]'), 'array → JS: ' + code);
  assert.ok(code.includes('function duaKali'), 'fungsi harus diterjemahkan');
});

t('arduino: soal wiring — jawaban benar diterima, salah ditolak', () => {
  const topic = CONTENT_ARDUINO[0];
  let n = 0;
  topic.lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex, i) => {
      if (ex.type !== 'wiring') return;
      n += 1;
      const where = lesson.id + '#' + i;
      const good = {};
      ex.slots.forEach((sl) => { good[sl.id] = sl.a; });
      assert.strictEqual(checkWiring(good, ex).correct, true, where + ': jawaban benar harus diterima');
      const bad = {};
      ex.slots.forEach((sl) => { bad[sl.id] = sl.options[sl.options.indexOf(sl.a) === 0 ? 1 : 0]; });
      assert.strictEqual(checkWiring(bad, ex).correct, false, where + ': jawaban salah harus ditolak');
    });
  });
  assert.ok(n >= 5, 'harus ada soal wiring, dapat ' + n);
});

t('arduino: diagram SVG dihasilkan untuk tiap soal ber-circuit', () => {
  let n = 0;
  CONTENT_ARDUINO[0].lessons.forEach((lesson) => {
    lesson.exercises.forEach((ex) => {
      if (!ex.circuit) return;
      n += 1;
      const svg = circuitSVG(ex.circuit, { alt: ex.q });
      assert.ok(svg.startsWith('<svg'), 'harus SVG');
      assert.ok(svg.includes('</svg>'), 'harus tertutup');
      assert.ok(!/NaN|undefined/.test(svg), 'tidak boleh ada NaN/undefined di SVG');
    });
  });
  assert.ok(n >= 5, 'harus ada diagram, dapat ' + n);
});

t('arduino: peta pin — pin PWM ditandai ~ di diagram pinmap', () => {
  const svg = circuitSVG({ parts: [{ k: 'pinmap' }] });
  assert.ok(svg.includes('~9'), 'pin 9 harus bertanda ~');
  assert.ok(svg.includes('A0'), 'pin A0 harus ada');
});


/* --- BGM (Musik Latar Akustik) --- */
t('bgm: modul memiliki API lengkap & aman di lingkungan Node', () => {
  assert.ok(BGM, 'BGM harus terdefinisi');
  assert.strictEqual(typeof BGM.play, 'function');
  assert.strictEqual(typeof BGM.pause, 'function');
  assert.strictEqual(typeof BGM.toggle, 'function');
  assert.strictEqual(typeof BGM.setEnabled, 'function');
  assert.strictEqual(typeof BGM.isEnabled, 'function');
  assert.strictEqual(typeof BGM.setVolume, 'function');
  assert.strictEqual(typeof BGM.getVolume, 'function');
  assert.strictEqual(typeof BGM.setMuted, 'function');
  assert.strictEqual(typeof BGM.isMuted, 'function');
  assert.strictEqual(typeof BGM.subscribe, 'function');
  assert.strictEqual(typeof BGM.unlock, 'function');
});

t('bgm: volume clamp 0..1 & subscribe listener dipanggil saat state berubah', () => {
  let notified = 0;
  const unsub = BGM.subscribe(() => { notified++; });

  BGM.setVolume(0.5);
  assert.strictEqual(BGM.getVolume(), 0.5);
  assert.ok(notified >= 1, 'listener harus terpanggil');

  BGM.setVolume(1.8);
  assert.strictEqual(BGM.getVolume(), 1, 'volume > 1 harus di-clamp ke 1');

  BGM.setVolume(-0.4);
  assert.strictEqual(BGM.getVolume(), 0, 'volume < 0 harus di-clamp ke 0');

  BGM.setEnabled(false);
  assert.strictEqual(BGM.isEnabled(), false);

  BGM.setEnabled(true);
  assert.strictEqual(BGM.isEnabled(), true);

  BGM.setMuted(true);
  assert.strictEqual(BGM.isMuted(), true);
  BGM.setMuted(false);
  assert.strictEqual(BGM.isMuted(), false);

  unsub();
  const countBefore = notified;
  BGM.setVolume(0.35);
  assert.strictEqual(notified, countBefore, 'unsub harus menghentikan pemanggilan listener');
});

t('router: routeInfo mengenali sub-halaman bgm-settings (#/profile/bgm & #/bgm)', () => {
  globalThis.location = { hash: '#/profile/bgm' };
  assert.strictEqual(routeInfo().name, 'bgm-settings');

  globalThis.location = { hash: '#/bgm' };
  assert.strictEqual(routeInfo().name, 'bgm-settings');

  globalThis.location = { hash: '#/profile' };
  assert.strictEqual(routeInfo().name, 'profile');
});

t('notifications: modul aman di Node.js & mengelola pengaturan notifikasi', () => {
  assert.strictEqual(typeof isNotificationSupported, 'function');
  assert.strictEqual(typeof getPermissionStatus, 'function');

  // Di Node.js Notification belum ada
  assert.strictEqual(isNotificationSupported(), false);
  assert.strictEqual(getPermissionStatus(), 'unsupported');

  // Pengaturan default
  const cfg = getNotificationSettings();
  assert.ok(cfg, 'Pengaturan harus objek');
  assert.strictEqual(typeof cfg.enabled, 'boolean');
  assert.strictEqual(typeof cfg.time, 'string');

  let notified = 0;
  const unsub = subscribeNotifications(() => { notified++; });

  const updated = updateNotificationSettings({ time: '20:15', streakReminder: true });
  assert.strictEqual(updated.time, '20:15');
  assert.strictEqual(notified, 1, 'subscriber harus dipanggil saat update setting');

  unsub();
});


t('streak: realtime engine menghitung status, sisa waktu, dan peringatan bahaya', () => {
  const info = getStreakRealtime();
  assert.ok(info, 'getStreakRealtime mengembalikan objek info');
  assert.strictEqual(typeof info.count, 'number');
  assert.strictEqual(typeof info.todayCompleted, 'boolean');
  assert.strictEqual(typeof info.streakAtRisk, 'boolean');
  assert.strictEqual(typeof info.timeLeftFormatted, 'string');
  assert.match(info.timeLeftFormatted, /^\d{2}:\d{2}:\d{2}$/, 'Format waktu tersisa harus HH:MM:SS');
  assert.ok(['saved', 'danger', 'inactive', 'active'].includes(info.status), 'Status harus valid');

  const sync = syncStreakRealtime();
  assert.strictEqual(typeof sync.count, 'number');
});

t('notifications: mendukung opsi streakDangerAlert & simulasi streak mau pecah', async () => {
  const cfg = updateNotificationSettings({ streakDangerAlert: true });
  assert.strictEqual(cfg.streakDangerAlert, true);

  // Fungsi simulasi aman di Node (kembalikan objek penolakan/unsupported)
  assert.strictEqual(typeof sendStreakDangerTestNotification, 'function');
  const res = await sendStreakDangerTestNotification();
  assert.strictEqual(res.ok, false);
  assert.strictEqual(res.permission, 'unsupported');
});


t('bibit-ml: ekstraksi & distilasi intisari konsep koding', () => {
  const insight = distillConceptInsight('<code><body></code> memuat semua konten yang tampil di layar pengunjung browser.');
  assert.ok(insight.includes('<body> memuat semua konten yang tampil di layar'));
  assert.ok(!insight.includes('<code>'));
  assert.ok(insight.endsWith('.'));
});

t('bibit-ml: penyerapan konsep baru & penambahan dialog dinamis', () => {
  clearLearnedConcepts();
  assert.strictEqual(getLearnedConcepts().length, 0);

  // Latih konsep 1: CSS Flexbox
  const cid1 = learnConceptFromExercise({
    topicId: 'css',
    topicName: 'CSS',
    lessonTitle: 'Flexbox Layout',
    ex: { explain: 'flex-direction mengatur orientasi elemen fleksibel menjadi baris atau kolom.' },
    correct: true,
  });
  assert.ok(cid1);
  assert.strictEqual(getLearnedConcepts().length, 1);

  // Latih konsep 2: JavaScript Arrow Function
  learnConceptFromExercise({
    topicId: 'js',
    topicName: 'JavaScript',
    lessonTitle: 'Fungsi Modern',
    ex: { explain: 'Arrow function tidak memiliki this sendiri, melainkan mewarisi dari scope luar.' },
    correct: true,
  });
  assert.strictEqual(getLearnedConcepts().length, 2);

  // Model ML menilai dan memilih dialog yang relevan
  const model = createDialogueModel();
  updateDialogueModel(model, { correct: true, topicId: 'js' });
  assert.ok(model.weights.bangga > 1.4);
  assert.ok(model.topicWeights['js'] > 1.0);

  // Dialog yang dihasilkan menyertakan topik & konsep yang dipelajari
  const ranked = scoreAndRankLearnedDialogues({ topicId: 'js' }, model, 42);
  assert.ok(ranked, 'Harus menghasilkan kandidat dialog dari konsep yang dipelajari');
  assert.strictEqual(typeof ranked.text, 'string');
  assert.ok(['speaking', 'happy', 'thinking'].includes(ranked.face), 'Wajah harus sinkron dengan nada obrolan');
  assert.ok(ranked.text.includes('CSS') || ranked.text.includes('JavaScript'), 'Teks dialog harus merefleksikan materi koding');

  // getAiTapDialogue juga merespons dengan materi koding
  const tapRes = getAiTapDialogue({ route: 'home' }, 77);
  assert.ok(tapRes);
  const tapText = typeof tapRes === 'object' ? tapRes.text : tapRes;
  assert.strictEqual(typeof tapText, 'string');
});


t('deepscan-fix: stateReset menjaga state.path valid & menghapus memori ML Bibit', () => {
  learnConceptFromExercise({
    topicId: 'html',
    topicName: 'HTML',
    lessonTitle: 'Test Reset',
    ex: { explain: 'Tag p membuat paragraf teks.' },
    correct: true,
  });
  assert.ok(getLearnedConcepts().length >= 1);

  globalThis.location = { hash: '#/profile' };
  stateReset();
  const s = getState();
  assert.ok(Array.isArray(s.path) && s.path.length > 0, 'state.path tidak boleh null setelah reset');
  assert.strictEqual(getLearnedConcepts().length, 0, 'memori konsep Bibit harus bersih setelah reset');
});

t('deepscan-fix: importSaveData tanpa field path tetap membangun path valid', () => {
  const res = importSaveData(JSON.stringify({ state: { progress: {}, streak: { count: 2, lastActive: null } } }));
  assert.strictEqual(res.ok, true);
  const s = getState();
  assert.ok(Array.isArray(s.path) && s.path.length > 0, 'state.path harus diisi otomatis saat impor tanpa path');
});

t('deepscan-fix: getAiTapDialogue tidak salah hitung soal terakhir pada soal 9/10', () => {
  clearLearnedConcepts();
  const res9 = getAiTapDialogue({ inSession: true, pos: 8, totalInSession: 10, hearts: 3 }, 1);
  const txt9 = typeof res9 === 'object' ? res9.text : res9;
  assert.ok(!txt9.includes('Soal terakhir'), 'Soal index 8 (ke-9) bukan soal terakhir dari 10');

  const res10 = getAiTapDialogue({ inSession: true, pos: 9, totalInSession: 10, hearts: 3 }, 1);
  const txt10 = typeof res10 === 'object' ? res10.text : res10;
  assert.ok(txt10.includes('Soal terakhir'), 'Soal index 9 (ke-10) harus dianggap soal terakhir');
});


t('uiFeedback: toast menambah & menghapus item, confirm aman di Node', async () => {
  const id = showToast('Pesan uji coba', { type: 'success', duration: 0 });
  assert.ok(id);
  assert.ok(getUiFeedbackState().toasts.some((x) => x.id === id));
  dismissToast(id);
  assert.ok(!getUiFeedbackState().toasts.some((x) => x.id === id));

  const confirmed = await showConfirm({ title: 'Test', message: 'Test' });
  assert.strictEqual(confirmed, false, 'showConfirm di Node tanpa window harus aman mengembalikan false');
});

t('streak-freeze: otomatis melindungi streak saat terlewat 1 hari jika punya perisai', () => {
  const twoDaysAgo = new Date(Date.now() - 2 * 86400000);
  const twoDaysAgoStr = twoDaysAgo.getFullYear() + '-' +
    String(twoDaysAgo.getMonth() + 1).padStart(2, '0') + '-' +
    String(twoDaysAgo.getDate()).padStart(2, '0');

  // Kasus 1: Punya 1 perisai → streak 7 hari diselamatkan!
  importSaveData(JSON.stringify({
    state: {
      progress: {},
      streak: { count: 7, lastActive: twoDaysAgoStr, freezes: 1, lastFreezeUsed: null },
    },
  }));
  const protectedInfo = getStreakRealtime();
  assert.strictEqual(protectedInfo.count, 7, 'Streak harus tetap utuh 7 hari');
  assert.strictEqual(protectedInfo.freezes, 0, '1 Perisai Streak harus terpakai');
  assert.strictEqual(protectedInfo.freezeUsedToday, true, 'freezeUsedToday harus true');
  assert.strictEqual(protectedInfo.status, 'danger', 'Status jadi danger agar user belajar hari ini');

  // Kasus 2: Tidak punya perisai (freezes: 0) → streak 7 hari pecah jadi 0
  importSaveData(JSON.stringify({
    state: {
      progress: {},
      streak: { count: 7, lastActive: twoDaysAgoStr, freezes: 0, lastFreezeUsed: null },
    },
  }));
  const brokenInfo = getStreakRealtime();
  assert.strictEqual(brokenInfo.count, 0, 'Tanpa perisai, streak harus pecah menjadi 0');
});


t('theme: mendukung system/light/dark, toggleTheme, & sanitasi nilai asing', () => {
  setTheme('dark');
  assert.strictEqual(getTheme(), 'dark');
  assert.strictEqual(getResolvedTheme(), 'dark');

  toggleTheme();
  assert.strictEqual(getTheme(), 'light');
  assert.strictEqual(getResolvedTheme(), 'light');

  setTheme('invalid-mode');
  assert.strictEqual(getTheme(), 'system', 'Nilai tema asing harus fallback ke system');
});


t('arduino-workbench: rangkaian LED + Resistor seri menyala aman tanpa peringatan', () => {
  const ch = WORKBENCH_CHALLENGES[0];
  const boardRes = { pins: { '13': { mode: 'OUTPUT', digital: 1, pwm: 0 } } };
  const res = evaluateWorkbenchCircuit(ch.demo.components, ch.demo.wires, boardRes);
  assert.strictEqual(res.hasShortCircuit, false);
  assert.strictEqual(res.warnings.length, 0);
  const ledSt = res.componentStates['c2'];
  assert.strictEqual(ledSt.lit, true);
  assert.strictEqual(ledSt.hasResistor, true);
  assert.strictEqual(ledSt.overcurrent, false);
});

t('arduino-workbench: deteksi korsleting (5V ke GND), tanpa resistor, & polaritas terbalik', () => {
  // 1. Short circuit
  const sc = evaluateWorkbenchCircuit([], [{ id: 'w1', from: { kind: 'board', pin: '5V' }, to: { kind: 'board', pin: 'GND1' } }], null);
  assert.strictEqual(sc.hasShortCircuit, true);
  assert.ok(sc.warnings.some((w) => w.code === 'short_circuit'));

  // 2. LED tanpa resistor
  const noRes = evaluateWorkbenchCircuit(
    [{ id: 'l1', type: 'led-red', slot: 0 }],
    [
      { id: 'w1', from: { kind: 'board', pin: 'D13' }, to: { kind: 'comp', compId: 'l1', leg: 'anode' } },
      { id: 'w2', from: { kind: 'comp', compId: 'l1', leg: 'cathode' }, to: { kind: 'board', pin: 'GND1' } },
    ],
    { pins: { '13': { mode: 'OUTPUT', digital: 1, pwm: 0 } } }
  );
  assert.strictEqual(noRes.componentStates['l1'].overcurrent, true);
  assert.ok(noRes.warnings.some((w) => w.code === 'led_no_resistor'));

  // 3. LED terbalik
  const rev = evaluateWorkbenchCircuit(
    [{ id: 'l1', type: 'led-red', slot: 0 }],
    [
      { id: 'w1', from: { kind: 'board', pin: 'D13' }, to: { kind: 'comp', compId: 'l1', leg: 'cathode' } },
      { id: 'w2', from: { kind: 'comp', compId: 'l1', leg: 'anode' }, to: { kind: 'board', pin: 'GND1' } },
    ],
    { pins: { '13': { mode: 'OUTPUT', digital: 1, pwm: 0 } } }
  );
  assert.strictEqual(rev.componentStates['l1'].lit, false);
  assert.strictEqual(rev.componentStates['l1'].reversed, true);
  assert.ok(rev.warnings.some((w) => w.code === 'led_reversed'));
});

t('arduino-workbench: pemetaan input Push Button & Potensiometer + rute #/arduino-lab', () => {
  const chBtn = WORKBENCH_CHALLENGES[2];
  const btnIn = buildSimInputsFromCircuit(chBtn.demo.components, chBtn.demo.wires, { 'btn:c1': true });
  assert.strictEqual(btnIn.buttons['2'], 0, 'Push Button ke GND saat ditekan harus LOW (0)');

  const chPot = WORKBENCH_CHALLENGES[3];
  const potIn = buildSimInputsFromCircuit(chPot.demo.components, chPot.demo.wires, { 'pot:c1': 780 });
  assert.strictEqual(potIn.analog['A0'], 780, 'Potensiometer harus memetakan nilai 0..1023 ke A0');

  globalThis.location = { hash: '#/arduino-lab' };
  assert.strictEqual(routeInfo().name, 'arduino-lab');
});

t('regresi buka soal: data lama codeduo_ai_dialogue_v1 tanpa topicWeights tetap bisa buka soal', async () => {
  const { initStore, stepStart, getSession, currentExercise, topicNodes } = await import('./src/store.js');
  const mem = {
    codeduo_ai_dialogue_v1: JSON.stringify({
      weights: { refleksi: 1.5, tips: 1.3 },
      interactions: 4,
      lr: 0.15,
      /* sengaja tanpa topicWeights untuk simulasi localStorage pengguna lama */
    }),
  };
  const prevLs = globalThis.localStorage;
  globalThis.localStorage = {
    getItem: (k) => (k in mem ? mem[k] : null),
    setItem: (k, v) => { mem[k] = String(v); },
    removeItem: (k) => { delete mem[k]; },
  };
  try {
    globalThis.location = { hash: '#/topic/laravel' };
    initStore();
    const first = topicNodes('laravel')[0];
    assert.ok(first, 'node laravel pertama harus ada');
    stepStart('laravel', first.id);
    assert.strictEqual(globalThis.location.hash, '#/lesson/laravel/' + first.id);
    assert.ok(getSession(), 'sesi pelajaran harus terbentuk');
    assert.ok(currentExercise(), 'soal pertama harus langsung tersedia');
  } finally {
    globalThis.localStorage = prevLs;
  }
});

t('materi terpisah: rute #/materi/:topicId & #/materi/:topicId/:lessonId + lessonGuide diperkaya', async () => {
  const { lessonGuide } = await import('./src/lessonGuides.js');
  globalThis.location = { hash: '#/materi/laravel' };
  assert.deepStrictEqual(routeInfo(), { name: 'materi', topicId: 'laravel', lessonId: null });

  globalThis.location = { hash: '#/materi/laravel/laravel-1' };
  assert.deepStrictEqual(routeInfo(), { name: 'materi', topicId: 'laravel', lessonId: 'laravel-1' });

  const laravel = CURRICULUM.find((x) => x.id === 'laravel');
  const g = lessonGuide(laravel.lessons[0], laravel);
  assert.ok(g && g.overview && g.overview.length > 60, 'overview harus cukup panjang dan jelas');
  assert.ok(Array.isArray(g.points) && g.points.length >= 2, 'poin konsep harus terisi');
  assert.ok(Array.isArray(g.examples), 'daftar contoh kode harus berupa array');
  assert.ok(Array.isArray(g.pitfalls) && g.pitfalls.length >= 1, 'pitfalls harus terisi');
  assert.ok(Number.isFinite(g.readMinutes) && g.readMinutes >= 2, 'estimasi waktu baca minimal 2 menit');
});

t('kualitas soal: nol pengecoh sampah CSS/route/migrasi di seluruh topik bahasa', () => {
  const junk = new Set(['css', 'route', 'migrasi']);
  const langIds = new Set([
    'react', 'nextjs', 'laravel', 'ruby', 'rails', 'elysia', 'go',
    'flutter', 'dart', 'kotlin', 'java', 'python', 'matlab', 'php', 'c', 'cpp',
    'docker', 'nodejs', 'bun',
    'kubernetes', 'cloudflare', 'vercel', 'netlify', 'git', 'github', 'gitlab',
  ]);
  let bad = 0;
  for (const topic of CURRICULUM) {
    if (!langIds.has(topic.id)) continue;
    for (const lesson of topic.lessons) {
      for (const ex of lesson.exercises) {
        if (ex.type !== 'mc' || !Array.isArray(ex.options)) continue;
        const hasJunk = ex.options.some((o, idx) => idx !== ex.a && junk.has(String(o).trim().toLowerCase()));
        if (hasJunk) bad++;
      }
    }
  }
  assert.strictEqual(bad, 0, 'masih ada soal dengan pengecoh terlalu jelas CSS/route/migrasi: ' + bad);
});

t('kualitas soal: nol duplikat template bernomor (#N:), judul generik Lesson N, & penjelasan terlalu singkat', () => {
  let numbered = 0;
  let genericTitles = 0;
  let shortExplains = 0;
  for (const topic of CURRICULUM) {
    for (const lesson of topic.lessons) {
      if (/^(SQL|DB|API|TS|REST|Web) Lesson \d+$/i.test(lesson.title)) genericTitles++;
      for (const ex of lesson.exercises) {
        if (/#\d+\s*:/.test(String(ex.q || ''))) numbered++;
        if (String(ex.explain || '').trim().length < 10) shortExplains++;
      }
    }
  }
  assert.strictEqual(numbered, 0, 'masih ada soal template bernomor #N:: ' + numbered);
  assert.strictEqual(genericTitles, 0, 'masih ada judul bab generik Lesson N: ' + genericTitles);
  assert.strictEqual(shortExplains, 0, 'masih ada explain < 10 karakter: ' + shortExplains);
});

t('bibit-ml: otomatis belajar dari halaman Materi & menghormati sakelar On/Off', async () => {
  const {
    initStore, isBibitMlEnabled, toggleBibitMl, observeMateriRead,
    getLearnedConcepts, clearLearnedConcepts,
  } = await import('./src/store.js');
  initStore();
  clearLearnedConcepts();
  assert.strictEqual(isBibitMlEnabled(), true, 'default ML Bibit harus ON');

  const okOn = observeMateriRead('laravel', 'laravel-1');
  assert.strictEqual(okOn, true, 'saat ON, membaca materi harus otomatis diserap Bibit');
  const afterOn = getLearnedConcepts();
  assert.ok(afterOn.some((c) => c.topicId === 'laravel' && c.source === 'materi'), 'konsep dari materi harus tersimpan');

  const nextState = toggleBibitMl();
  assert.strictEqual(nextState, false, 'toggleBibitMl harus mematikan ML');
  assert.strictEqual(isBibitMlEnabled(), false);

  const countBeforeOff = getLearnedConcepts().length;
  const okOff = observeMateriRead('python', 'python-1');
  assert.strictEqual(okOff, false, 'saat OFF, Bibit tidak boleh menyerap materi baru');
  assert.strictEqual(getLearnedConcepts().length, countBeforeOff, 'jumlah konsep tidak boleh bertambah saat OFF');

  toggleBibitMl(); /* kembalikan ke ON */
  assert.strictEqual(isBibitMlEnabled(), true);
});

t('bgm: preset fokus belajar bawaan & katalog Pixabay hanya berisi lagu tenang untuk belajar', async () => {
  const { BGM } = await import('./bgm.js');
  const presets = BGM.getPresets();
  assert.strictEqual(presets.length, 3, 'harus ada 3 preset fokus belajar bawaan');
  assert.strictEqual(BGM.getPreset(), 'acoustic-calm');
  await BGM.setPreset('lofi-pad');
  assert.strictEqual(BGM.getPreset(), 'lofi-pad');
  await BGM.setPreset('invalid-preset-xyz');
  assert.strictEqual(BGM.getPreset(), 'lofi-pad', 'preset asing harus ditolak');
  await BGM.setPreset('acoustic-calm');

  const fs = await import('node:fs');
  const catalog = JSON.parse(fs.readFileSync(new URL('./public/pixabay-acoustic-catalog.json', import.meta.url), 'utf8'));
  const banned = new Set(['px-loop', 'px-folk', 'px-motivation', 'px-inspiring']);
  assert.strictEqual(catalog.length, 3, 'katalog harus terkurasi 3 track tenang untuk belajar');
  assert.ok(catalog.every((item) => !banned.has(item.id)), 'track yang terlalu cepat/riang harus sudah dihapus');
});

t('notifications-realtime: ubah jam mereset lastSentDate, hitung mundur akurat, & fallback Web Notification strip actions', async () => {
  const notif = await import('./src/notifications.js');
  notif.updateNotificationSettings({ enabled: true, time: '08:00', lastSentDate: '2026-12-04' });
  const afterChange = notif.updateNotificationSettings({ time: '19:30' });
  assert.strictEqual(afterChange.time, '19:30');
  assert.strictEqual(afterChange.lastSentDate, null, 'mengubah jam pengingat harus mereset lastSentDate agar jadwal baru hari ini berjalan realtime');

  const fixedNow = new Date(2026, 11, 4, 19, 25, 0, 0);
  const info = notif.getNextReminderInfo(fixedNow);
  assert.strictEqual(info.time, '19:30');
  assert.strictEqual(info.remainingMs, 5 * 60 * 1000, 'sisa waktu harus tepat 5 menit (300000ms)');
  assert.strictEqual(info.formatted, '00:05:00');

  /* Verifikasi fallback new Notification() tidak mengirim properti actions yang memicu TypeError di browser desktop */
  let capturedOpts = null;
  const prevWin = globalThis.window;
  const prevNotif = globalThis.Notification;
  globalThis.Notification = class MockNotification {
    constructor(title, opts) { capturedOpts = opts; }
    static get permission() { return 'granted'; }
    close() {}
  };
  globalThis.window = { Notification: globalThis.Notification, focus() {}, location: { hash: '#/' } };
  try {
    const ok = await notif.sendLocalNotification('Tes Realtime', {
      body: 'Halo',
      actions: [{ action: 'open', title: 'Buka' }],
    });
    assert.strictEqual(ok, true);
    assert.strictEqual('actions' in capturedOpts, false, 'fallback new Notification() tidak boleh menyertakan actions');
  } finally {
    globalThis.window = prevWin;
    globalThis.Notification = prevNotif;
  }
});

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed === 0 ? 0 : 1);