// How each Money Move is completed in the app, for admins.
// auto = recorded automatically by an action in the app; self = learner taps "I did it".
const AUTO = {
  'create-emergency-fund': 'Recorded automatically when the learner creates an emergency fund goal on Money (or confirms an existing goal as their emergency fund).',
};
const TOOL_HINT = {
  'connect-bank': 'Learner opens Money Hub to link a bank, then taps "I did it". Linking itself is not verified.',
};

export function moveOps(move) {
  if (!move) return null;
  if (AUTO[move.key]) return { mode: 'Automatic', how: AUTO[move.key] };
  return {
    mode: 'Self-reported',
    how: TOOL_HINT[move.key] || 'Learner does the step on their own (statement, calculator or notes) and taps "I did it". Nothing is verified.',
  };
}