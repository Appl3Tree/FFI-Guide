import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

async function loadTsModule(relPath) {
  const result = await esbuild.build({
    entryPoints: [path.join(root, relPath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node20',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code, 'utf8').toString('base64')}`;
  return import(dataUrl);
}

const [walkthroughMod, equipMod, progressMod] = await Promise.all([
  loadTsModule('src/data/walkthrough.ts'),
  loadTsModule('src/data/equipmentAndChests.ts'),
  loadTsModule('src/data/progressIds.ts'),
]);

const { WALKTHROUGH_STEPS } = walkthroughMod;
const { CHEST_LOCATIONS } = equipMod;
const { ALL_PROGRESS_IDS, PROGRESS_LABELS, getPlaystyleIds, evaluateGate } = progressMod;

const VALID_RECOVERY = new Set([
  'always-available',
  'revisitable-dungeon',
  'pre-finale-prep',
  'gba-psp-bonus',
]);

const allIdSet = new Set(ALL_PROGRESS_IDS);
const true100Set = new Set(getPlaystyleIds('100%'));

// 1. Verify zero permanent missables — every chest location & pickup has valid RecoveryStatus
for (const loc of CHEST_LOCATIONS) {
  assert.ok(VALID_RECOVERY.has(loc.recovery), `Invalid recovery status on ${loc.id}: ${loc.recovery}`);
}
for (const step of WALKTHROUGH_STEPS) {
  for (const pickup of step.pickupChecks) {
    assert.ok(VALID_RECOVERY.has(pickup.recovery), `Invalid recovery status on ${pickup.id}: ${pickup.recovery}`);
  }
}

// 2. Collect and validate every PreCutoffGate & enforce True 100% Gate Release Invariant
const gates = WALKTHROUGH_STEPS.filter((s) => Boolean(s.gate)).map((s) => ({
  stepId: s.id,
  gate: s.gate,
}));
assert.ok(gates.length >= 6, `Expected at least 6 major progression gates, found ${gates.length}`);

const seenGateIds = new Set();
for (const { stepId, gate } of gates) {
  assert.ok(!seenGateIds.has(gate.id), `Duplicate gate id: ${gate.id}`);
  seenGateIds.add(gate.id);
  assert.ok(VALID_RECOVERY.has(gate.recovery), `Invalid gate recovery on ${gate.id}`);
  assert.ok(gate.requiredCheckIds.length > 0, `Gate ${gate.id} on ${stepId} must require at least 1 check`);

  for (const reqId of gate.requiredCheckIds) {
    assert.ok(allIdSet.has(reqId), `Gate ${gate.id} references unregistered checkId '${reqId}'`);
    assert.ok(PROGRESS_LABELS[reqId], `Gate ${gate.id} checkId '${reqId}' missing label`);
    assert.ok(
      true100Set.has(reqId),
      `Gate ${gate.id} checkId '${reqId}' must be included in True 100% playstyle`,
    );
  }

  // Empty checked state -> MUST NOT release in 100% mode
  const emptyEval = evaluateGate(gate, '100%', {});
  assert.equal(emptyEval.isSafe, false, `Gate ${gate.id} released with 0 checks in 100% mode!`);
  assert.equal(emptyEval.remainingIds.length, gate.requiredCheckIds.length);
  assert.equal(emptyEval.completedIds.length, 0);

  // Leave exactly ONE required ID unchecked -> MUST NOT release in 100% mode
  for (const missingId of gate.requiredCheckIds) {
    const partial = {};
    for (const id of gate.requiredCheckIds) {
      if (id !== missingId) partial[id] = true;
    }
    const partialEval = evaluateGate(gate, '100%', partial);
    assert.equal(
      partialEval.isSafe,
      false,
      `True 100% Gate Release Invariant violated on ${gate.id}: released while '${missingId}' was unchecked!`,
    );
    assert.deepEqual(partialEval.remainingIds, [missingId]);
  }

  // All required IDs checked -> MUST release in 100% mode
  const allChecked = Object.fromEntries(gate.requiredCheckIds.map((id) => [id, true]));
  const fullEval = evaluateGate(gate, '100%', allChecked);
  assert.equal(fullEval.isSafe, true, `Gate ${gate.id} failed to release when all required checks were complete!`);
  assert.equal(fullEval.remainingIds.length, 0);
  assert.equal(fullEval.completedIds.length, gate.requiredCheckIds.length);
}

// 3. Verify Warmech / 15-Puzzle / Class Change / Excalibur gating across Playstyle modes
const fortressGate = gates.find((g) => g.gate.id === 'gate-flying-fortress-5f')?.gate;
assert.ok(fortressGate, 'Missing gate-flying-fortress-5f');
assert.ok(fortressGate.requiredCheckIds.includes('pickup-rare-warmech'));

// Platinum & 100% MUST hold on Warmech; Story mode MUST NOT block on Warmech rare spawn
const allExceptWarmech = Object.fromEntries(
  fortressGate.requiredCheckIds
    .filter((id) => id !== 'pickup-rare-warmech')
    .map((id) => [id, true]),
);
assert.equal(evaluateGate(fortressGate, '100%', allExceptWarmech).isSafe, false);
assert.equal(evaluateGate(fortressGate, 'platinum', allExceptWarmech).isSafe, false);
assert.equal(evaluateGate(fortressGate, 'story', allExceptWarmech).isSafe, true);

const finaleGate = gates.find((g) => g.gate.id === 'gate-pre-final-sanctum')?.gate;
assert.ok(finaleGate, 'Missing gate-pre-final-sanctum');
for (const keyCheck of [
  'pickup-minigame-15puzzle',
  'pickup-class-change',
  'pickup-rare-warmech',
  'pickup-excalibur',
]) {
  assert.ok(
    finaleGate.requiredCheckIds.includes(keyCheck),
    `Pre-finale gate must include '${keyCheck}'`,
  );
}

console.log(
  `[audit-missables] PASS — ${gates.length} gates verified; True 100% Gate Release Invariant holds across every required check; Story/Platinum/100% separation verified.`,
);
